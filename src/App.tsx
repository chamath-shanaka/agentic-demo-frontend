import { useCallback, useEffect, useState } from 'react'
import { approveTicket, createTicket, listTickets, rejectTicket } from './api'
import { TicketDetail } from './components/TicketDetail'
import { TicketForm } from './components/TicketForm'
import { TicketList } from './components/TicketList'
import type { Ticket } from './types'

type BusyAction = 'submit' | 'approve' | 'reject' | null

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState<BusyAction>(null)
  const [error, setError] = useState<string | null>(null)

  const selected = tickets.find((ticket) => ticket.id === selectedId) ?? null

  const refresh = useCallback(async () => {
    const next = await listTickets()
    setTickets(next)
    setSelectedId((current) => current ?? next[0]?.id ?? null)
    return next
  }, [])

  useEffect(() => {
    let active = true

    listTickets()
      .then((next) => {
        if (!active) return
        setTickets(next)
        setSelectedId(next[0]?.id ?? null)
      })
      .catch((caught: unknown) => {
        if (active) setError(errorMessage(caught))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function handleSubmit(title: string, description: string) {
    setBusy('submit')
    setError(null)
    try {
      const created = await createTicket(title, description)
      await refresh()
      setSelectedId(created.id)
    } catch (caught) {
      setError(errorMessage(caught))
      try {
        await refresh()
      } catch {
        // The original error is the one to show.
      }
      throw caught
    } finally {
      setBusy(null)
    }
  }

  async function handleDecision(action: 'approve' | 'reject', feedback: string) {
    if (selectedId == null) return
    setBusy(action)
    setError(null)
    try {
      const updated =
        action === 'approve'
          ? await approveTicket(selectedId, feedback)
          : await rejectTicket(selectedId, feedback)
      setTickets((current) =>
        current.map((ticket) => (ticket.id === updated.id ? updated : ticket)),
      )
    } catch (caught) {
      setError(errorMessage(caught))
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4">
          <span className="text-xl font-semibold">AI Support Desk</span>
          <span className="hidden text-sm opacity-60 sm:inline">
            Triage, investigate, approve, resolve
          </span>
        </div>
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-4 lg:p-6">
        {busy === 'submit' && (
          <div role="status" className="alert alert-info">
            <span className="loading loading-spinner" />
            <span>Triage agent is running, then the investigation agent. This can take a minute.</span>
          </div>
        )}
        {busy === 'approve' && (
          <div role="status" className="alert alert-info">
            <span className="loading loading-spinner" />
            <span>Resolution agent is preparing the customer response.</span>
          </div>
        )}
        {error && (
          <div role="alert" className="alert alert-error">
            <span>{error}</span>
          </div>
        )}

        <div className="grid items-start gap-4 lg:grid-cols-[22rem_1fr]">
          <div className="flex flex-col gap-4">
            <TicketForm
              disabled={busy !== null}
              submitting={busy === 'submit'}
              onSubmit={handleSubmit}
            />
            <TicketList
              tickets={tickets}
              selectedId={selectedId}
              loading={loading}
              onSelect={setSelectedId}
            />
          </div>
          <TicketDetail
            ticket={selected}
            pending={busy === 'approve' || busy === 'reject' ? busy : null}
            onApprove={(feedback) => void handleDecision('approve', feedback)}
            onReject={(feedback) => void handleDecision('reject', feedback)}
          />
        </div>
      </main>
    </div>
  )
}
