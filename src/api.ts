import type { Ticket } from './types'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response

  try {
    response = await fetch(path, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...init?.headers,
      },
    })
  } catch {
    throw new Error(
      'Could not reach the API. Start the backend on http://127.0.0.1:8000.',
    )
  }

  if (!response.ok) {
    throw new Error(await readError(response))
  }

  return response.json() as Promise<T>
}

async function readError(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json()
    if (body && typeof body === 'object' && 'detail' in body) {
      const detail = (body as { detail: unknown }).detail
      if (typeof detail === 'string') return detail
      if (Array.isArray(detail)) {
        const messages = detail
          .map((item) =>
            item && typeof item === 'object' && 'msg' in item
              ? String((item as { msg: unknown }).msg)
              : '',
          )
          .filter(Boolean)
        if (messages.length > 0) return messages.join(' ')
      }
    }
  } catch {
    // The body was not JSON.
  }

  return `Request failed (${response.status})`
}

export function listTickets(): Promise<Ticket[]> {
  return request<Ticket[]>('/api/tickets')
}

export function createTicket(title: string, description: string): Promise<Ticket> {
  return request<Ticket>('/api/tickets', {
    method: 'POST',
    body: JSON.stringify({ title, description }),
  })
}

export function approveTicket(ticketId: number, feedback: string): Promise<Ticket> {
  return request<Ticket>(`/api/tickets/${ticketId}/approve`, {
    method: 'POST',
    body: JSON.stringify({ feedback }),
  })
}

export function rejectTicket(ticketId: number, feedback: string): Promise<Ticket> {
  return request<Ticket>(`/api/tickets/${ticketId}/reject`, {
    method: 'POST',
    body: JSON.stringify({ feedback }),
  })
}
