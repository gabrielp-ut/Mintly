import { distributeCents, parseAmount } from './money.js'
export const cents = value => Math.round(Number(value || 0) * 100)

export function recommendationPercentages(settings) {
  const savings = Number(settings.savings_percentage)
  const investment = Number(settings.investment_percentage)
  if (![savings, investment].every(x => Number.isInteger(x) && x >= 0 && x <= 100) || savings + investment > 100) {
    throw new Error('Los porcentajes deben ser enteros entre 0 y 100 y sumar como máximo 100%. / Percentages must be whole numbers between 0 and 100 and total at most 100%.')
  }
  return { savings_percentage: savings, investment_percentage: investment, usable_percentage: 100 - savings - investment }
}

export function savingsSuggestions(month, settings) {
  const percentages = recommendationPercentages(settings)
  const income = cents(month.incomeReceived)
  const [savingTarget, investmentTarget] = distributeCents(income, [percentages.savings_percentage, percentages.investment_percentage, percentages.usable_percentage])
  return { savingTarget: savingTarget / 100, investmentTarget: investmentTarget / 100,
    savingRemaining: Math.max(0, savingTarget - cents(month.savings)) / 100,
    investmentRemaining: Math.max(0, investmentTarget - cents(month.investments)) / 100 }
}

// Existing manual goal balances are allocation requests, never additional savings.
// If savings are corrected downward, scale allocations to the real pool, preserving proportions.
export function goalFunding(goals, totalSavings) {
  const budget = Math.max(0, cents(totalSavings))
  const rows = goals.map(goal => ({ ...goal, requested: Math.max(0,cents(goal.saved_amount)) }))
  const requested = rows.reduce((sum,row) => sum + row.requested, 0)
  const scaled = requested > budget
  const allocations = rows.map(row => {
    const exact = scaled ? row.requested * budget / requested : row.requested
    return { ...row, allocated: Math.floor(exact), fraction: exact - Math.floor(exact) }
  })
  let remainder = (scaled ? budget : requested) - allocations.reduce((sum,row) => sum + row.allocated, 0)
  for (const row of [...allocations].sort((a,b) => b.fraction - a.fraction || String(a.id).localeCompare(String(b.id)))) {
    if (remainder <= 0) break
    row.allocated += 1
    remainder -= 1
  }
  const assigned = allocations.reduce((sum,row) => sum + row.allocated, 0)
  return { goals: allocations.map(({ requested, allocated, fraction, ...goal }) => ({ ...goal, allocated_amount: allocated / 100 })),
    assigned: assigned / 100, unassigned: (budget - assigned) / 100, adjusted: scaled }
}

export function validateGoalAllocations(goals, totalSavings, amounts) {
  const byId = new Map(amounts.map(row => [row.id, row.amount]))
  if (byId.size !== goals.length || amounts.length !== goals.length || goals.some(g => !byId.has(g.id))) {
    throw new Error('Las metas cambiaron. Cierra y vuelve a abrir el reparto. / Goals changed. Reopen allocation.')
  }
  let assigned = 0
  for (const goal of goals) {
    const raw = byId.get(goal.id)
    const amount = parseAmount(raw)
    if (amount === null) {
      throw new Error('Introduce un importe válido con máximo dos decimales. / Enter a valid amount with at most two decimal places.')
    }
    assigned += cents(amount)
  }
  if (assigned > cents(totalSavings)) throw new Error('El reparto supera tu ahorro acumulado. / Allocation exceeds accumulated savings.')
  return goals.map(goal => ({ ...goal, saved_amount: parseAmount(byId.get(goal.id)) }))
}
