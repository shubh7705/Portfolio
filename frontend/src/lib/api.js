export const API_BASE = import.meta.env.VITE_API_URL || ''

export async function fetchProjects() {
  const res = await fetch(`${API_BASE}/api/projects`)
  if (!res.ok) throw new Error(`Failed to load projects (${res.status})`)
  return res.json()
}

export async function sendContactMessage(payload) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const detail = Array.isArray(data.detail)
      ? data.detail.map(issue => issue.loc.slice(1).join('.') + ': ' + issue.msg).join('. ')
      : data.detail
    throw new Error(detail || `Failed to send message (${res.status})`)
  }
  if (data.status !== 'sent') {
    throw new Error('Delivery could not be confirmed. Please email shubhamjadhav7705@gmail.com directly.')
  }
  return data
}
