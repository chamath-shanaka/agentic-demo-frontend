import type { Ticket } from '../types'
import { formatWhen, statusBadgeClass, statusLabel } from '../status'

interface TicketListProps {
  tickets: Ticket[]
  selectedId: number | null
  loading: boolean
  onSelect: (ticketId: number) => void
}

export function TicketList({ tickets, selectedId, loading, onSelect }: TicketListProps) {
  return (
    <div className="card bg-base-100 shadow-sm">
      <div className="card-body">
        <h2 className="card-title">Tickets</h2>
        {loading && (
          <div className="flex items-center gap-2 text-sm">
            <span className="loading loading-spinner loading-sm" />
            Loading tickets
          </div>
        )}
        {!loading && tickets.length === 0 && (
          <p className="text-sm opacity-70">No tickets yet.</p>
        )}
        {tickets.length > 0 && (
          <ul className="menu w-full p-0">
            {tickets.map((ticket) => (
              <li key={ticket.id}>
                <button
                  type="button"
                  className={ticket.id === selectedId ? 'menu-active' : undefined}
                  onClick={() => onSelect(ticket.id)}
                >
                  <span className="flex w-full flex-col items-start gap-1">
                    <span className="font-medium">{ticket.title}</span>
                    <span className="flex flex-wrap items-center gap-2">
                      <span className={statusBadgeClass(ticket.status)}>
                        {statusLabel(ticket.status)}
                      </span>
                      <span className="text-xs opacity-60">
                        #{ticket.id}
                        {ticket.created_at ? ` · ${formatWhen(ticket.created_at)}` : ''}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
