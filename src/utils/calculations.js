import { generateOccurrences, applyExceptions } from './recurrence.js'
import { monthKey, isoDate, parseLocalDate } from './format.js'

function periodData({ transactions = [], recurring = [], exceptions = [], monthDate = new Date(), today = new Date() }) {
  const key = monthKey(monthDate)
  const todayIso = isoDate(today)
  const real = transactions.filter(x => monthKey(x.date) === key)
  const occurrences = applyExceptions(recurring.flatMap(r => generateOccurrences(r, monthDate)), exceptions)
    .filter(v => !real.some(r => r.recurring_id === v.recurring_id && r.date === v.date))
  const virtual = occurrences.filter(x => !x.skipped)
  const all = [...real, ...virtual]
  const sum = rows => rows.reduce((total, x) => total + Math.round(Number(x.amount) * 100), 0) / 100
  const incomeReceived = sum(all.filter(x => x.type === 'income' && x.date <= todayIso))
  const allExpenses = all.filter(x => x.type === 'expense')
  const actualExpense = sum(allExpenses.filter(x => x.date <= todayIso))
  const scheduledExpense = sum(allExpenses.filter(x => x.date > todayIso))
  // One-time allocations reserve money on registration; recurring allocations count when due.
  const allocations = all.filter(x => (!x.scheduled && !x.recurring_id) || x.date <= todayIso)
  const savings = sum(allocations.filter(x => x.type === 'savings'))
  const investments = sum(allocations.filter(x => x.type === 'investment'))
  const totalExpenses = sum(allExpenses)
  const available = Math.round((incomeReceived - totalExpenses - savings - investments) * 100) / 100
  const upcomingIncome = all.filter(x => x.type === 'income' && x.date > todayIso)
    .sort((a, b) => a.date.localeCompare(b.date))[0] || null
  return { real, virtual, occurrences, allExpenses, incomeReceived, actualExpense, scheduledExpense,
    totalExpenses, savings, investments, available, upcomingIncome }
}

// Carry each prior month's net balance forward once, without creating income rows.
export function monthData({ transactions = [], recurring = [], exceptions = [], monthDate = new Date(), today = new Date() }) {
  const key = monthKey(monthDate)
  const byMonth = new Map()
  let firstMonth = key
  for (const row of transactions) {
    const month = monthKey(row.date)
    if (month < firstMonth) firstMonth = month
    if (!byMonth.has(month)) byMonth.set(month, [])
    byMonth.get(month).push(row)
  }
  for (const rule of recurring) {
    const start = monthKey(rule.start_date)
    if (rule.active !== false && start < firstMonth) firstMonth = start
  }
  const cursor = parseLocalDate(`${firstMonth}-01`)
  let carryCents = 0
  while (monthKey(cursor) < key) {
    const previous = periodData({ transactions: byMonth.get(monthKey(cursor)) || [], recurring, exceptions, monthDate: cursor, today })
    carryCents += Math.round(previous.available * 100)
    cursor.setMonth(cursor.getMonth() + 1)
  }
  const current = periodData({ transactions: byMonth.get(key) || [], recurring, exceptions, monthDate: parseLocalDate(`${key}-01`), today })
  return { ...current, carryOver: carryCents / 100, monthlyNet: current.available,
    available: (carryCents + Math.round(current.available * 100)) / 100 }
}
