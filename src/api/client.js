const BASE = import.meta.env.VITE_API_BASE || ''

async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const err = new Error(body.error || body.message || `HTTP ${res.status}`)
    err.status = res.status
    throw err
  }
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

export const get  = (path)        => apiFetch(path)
export const post = (path, body)  => apiFetch(path, { method: 'POST', body: JSON.stringify(body) })
export const del  = (path)        => apiFetch(path, { method: 'DELETE' })
