// Accept a single decimal separator; never guess thousands separators or round extra digits.
export function parseAmount(value) {
  const text = String(value ?? '').trim()
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(text)) return null
  const [whole, fraction = ''] = text.replace(',', '.').split('.')
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
  return Number.isSafeInteger(cents) && cents <= 999999999999 ? cents / 100 : null
}

export function distributeCents(total, weights) {
  if (!Number.isSafeInteger(total) || total < 0 || weights.some(x => !Number.isInteger(x) || x < 0) || weights.reduce((a,b)=>a+b,0) !== 100) throw new Error('Invalid allocation')
  const rows = weights.map((weight,index)=>({index,amount:Math.floor(total*weight/100),remainder:total*weight%100}))
  let left = total - rows.reduce((sum,row)=>sum+row.amount,0)
  for (const row of [...rows].sort((a,b)=>b.remainder-a.remainder||a.index-b.index)) {
    if (left-- <= 0) break
    row.amount++
  }
  return rows.map(row=>row.amount)
}
