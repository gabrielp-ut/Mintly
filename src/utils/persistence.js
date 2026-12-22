// A confirmed write remains successful even if refreshing the screen subsequently fails.
export async function saveAndRefresh({ write, apply, refresh, current = () => true, onRefreshError }) {
  const result = await write()
  if (result.error) throw result.error
  if (!current()) return { error: new Error('La sesión cambió. / Session changed.') }
  apply()
  try {
    const loaded = await refresh()
    if (loaded?.error) throw loaded.error
    return { error: null, saved: true }
  } catch (error) {
    if (current()) onRefreshError(error)
    return { error: null, saved: true, refreshPending: true }
  }
}

export function snapshotFilters(query, original) {
  if (!original) throw new Error('Vuelve a abrir el movimiento antes de editar. / Reopen the transaction before editing.')
  for (const key of ['date','type','amount','concept','category']) query = query.eq(key,original[key])
  query = original.recurring_id ? query.eq('recurring_id',original.recurring_id) : query.is('recurring_id',null)
  return query
}

export function requireChanged(result) {
  if (result.error) return result
  if (!result.data?.length) return { error: new Error('El movimiento cambió o fue eliminado en otro dispositivo. Actualiza y vuelve a abrirlo. / The transaction changed or was deleted on another device. Refresh and reopen it.') }
  return result
}

export function ledgerSnapshot(state) {
  return Object.fromEntries(['transactions','recurring','exceptions','goals'].map(key=>[key,[...state[key]].sort((a,b)=>a.id.localeCompare(b.id))]))
}

export async function createOnce(client, table, row) {
  const inserted = await client.from(table).upsert(row, { onConflict:'id',ignoreDuplicates:true }).select('id')
  if (inserted.error || inserted.data?.length) return inserted
  const existing = await client.from(table).select('*').eq('id',row.id).eq('user_id',row.user_id).maybeSingle()
  if (existing.error) return existing
  const matches = existing.data && Object.entries(row).every(([key,value])=>JSON.stringify(existing.data[key])===JSON.stringify(value))
  if (!matches) return { error:new Error('Este intento ya se guardó con otros datos. Actualiza la vista y edita el movimiento existente. / This attempt was already saved with different data. Refresh and edit the existing record.') }
  return { error:null,data:[{ id:row.id }] }
}

export function transactionSnapshot(row) {
  return Object.fromEntries(['id','date','type','amount','category','concept','recurring_id'].map(key=>[key,key==='recurring_id'?(row[key] || null):row[key]]))
}

export function sameGoalBalances(current, expected) {
  if (!expected || current.length !== expected.length) return false
  return current.every(goal => expected.some(old => old.id === goal.id && Number(old.saved_amount) === Number(goal.saved_amount) && Number(old.target_amount) === Number(goal.target_amount)))
}
