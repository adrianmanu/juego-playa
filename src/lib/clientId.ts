const KEY = 'fiesta-playa-client-id'

export function getClientId(): string {
  try {
    const existing = sessionStorage.getItem(KEY)
    if (existing) return existing
    const id = crypto.randomUUID()
    sessionStorage.setItem(KEY, id)
    return id
  } catch {
    return `tmp-${Math.random().toString(36).slice(2)}`
  }
}
