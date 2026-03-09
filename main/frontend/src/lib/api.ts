export async function apiFetch(path: string, options: RequestInit = {}) {
  const base = import.meta.env.VITE_API_URL
  const token = await window.electron?.readToken?.() // optional for desktop
  const headers = new Headers(options.headers || {})
  headers.set('Authorization', `Bearer ${token || ''}`)

  const res = await fetch(`${base}${path}`, {
    ...options,
    headers,
  })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}
