// Sentence case, canonical accents and whitespace keep user-created tags consistent.
export function normalizeCategory(value = '') {
  const clean = String(value ?? '').normalize('NFC').trim().replace(/\s+/gu, ' ').toLocaleLowerCase('es')
  return clean.charAt(0).toLocaleUpperCase('es') + clean.slice(1)
}

export function categoryNames(rows, type) {
  return [...new Set(rows.filter(row => !type || row.type === type)
    .map(row => normalizeCategory(row.category)).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'es'))
}

export function compareTransactions(a, b, order = 'date', language = 'es') {
  if (order === 'category') {
    const categoryOrder = normalizeCategory(a.category).localeCompare(normalizeCategory(b.category), language)
    if (categoryOrder) return categoryOrder
  }
  const dateOrder = a.date.localeCompare(b.date)
  return (order === 'date-desc' ? -dateOrder : dateOrder) || String(a.id).localeCompare(String(b.id))
}

// Use monthData.allExpenses: occurrences have already been deduplicated and exceptions applied.
export function expenseCategoryTotals(rows, today) {
  const groups = new Map()
  for (const row of rows) {
    if (row.type !== 'expense' || row.skipped) continue
    const category = normalizeCategory(row.category) || 'Sin categoría'
    const group = groups.get(category) || { category, actualCents: 0, scheduledCents: 0 }
    const key = row.date <= today ? 'actualCents' : 'scheduledCents'
    group[key] += Math.round(Number(row.amount) * 100)
    groups.set(category, group)
  }
  return [...groups.values()].map(({ category, actualCents, scheduledCents }) => ({
    category, actual: actualCents / 100, scheduled: scheduledCents / 100,
    total: (actualCents + scheduledCents) / 100,
  })).sort((a, b) => b.total - a.total || a.category.localeCompare(b.category, 'es'))
}
