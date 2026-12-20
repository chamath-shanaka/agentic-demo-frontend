import type { Ticket } from '../types'
import { flowSteps, formatWhen, severityBadgeClass, statusBadgeClass, statusLabel } from '../status'
import { ReviewPanel } from './ReviewPanel'

interface TicketDetailProps {
  ticket: Ticket | null
  pending: 'approve' | 'reject' | null
  onApprove: (feedback: string) => void
  onReject: (feedback: string) => void
}

export function TicketDetail({ ticket, pending, onApprove, onReject }: TicketDetailProps) {
  if (!ticket) {
    return (
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          <h2 className="card-title">Ticket</h2>
          <p className="opacity-70">
            Submit a ticket to see triage, investigation, and the approval step.
          </p>
        </div>
      </div>
    )
  }

  const triage = ticket.triage_result
  const investigation = ticket.investigation_result
  const resolution = ticket.resolution_result
  const confidence = investigation ? Math.round(investigation.confidence * 100) : 0

  return (
    <div className="flex flex-col gap-4">
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="card-title">{ticket.title}</h2>
            <span className={statusBadgeClass(ticket.status)}>{statusLabel(ticket.status)}</span>
          </div>
          <p className="text-xs opacity-60">
            #{ticket.id}
            {ticket.created_at ? ` · ${formatWhen(ticket.created_at)}` : ''}
          </p>
          <p className="whitespace-pre-wrap">{ticket.description}</p>
          <ul className="steps steps-vertical lg:steps-horizontal w-full">
            {flowSteps(ticket).map((step) => (
              <li key={step.name} className={step.className}>
                {step.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {ticket.status === 'FAILED' && (
        <div role="alert" className="alert alert-error">
          <span>The agent workflow failed. Check the backend logs.</span>
        </div>
      )}

      {triage && (
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h3 className="card-title">Triage agent</h3>
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-outline">{triage.category}</span>
              <span className={severityBadgeClass(triage.severity)}>{triage.severity}</span>
            </div>
            <p>{triage.summary}</p>
            {triage.key_details.length > 0 && (
              <ul className="list">
                {triage.key_details.map((detail, index) => (
                  <li key={`${detail}-${index}`} className="list-row">
                    {detail}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {investigation && (
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h3 className="card-title">Investigation agent</h3>
            <div className="stat bg-base-200 rounded-box px-4 py-3">
              <div className="stat-title">Confidence</div>
              <div className="stat-value text-2xl">{confidence}%</div>
              <progress className="progress progress-primary w-56" value={confidence} max={100} />
            </div>
            <div>
              <h4 className="font-semibold">Recommended solution</h4>
              <p className="whitespace-pre-wrap">{investigation.recommended_solution}</p>
            </div>
            <StringList title="Likely causes" items={investigation.likely_causes} />
            <StringList title="Evidence" items={investigation.evidence} />
          </div>
        </section>
      )}

      {ticket.status === 'AWAITING_APPROVAL' && (
        <ReviewPanel
          key={ticket.id}
          pending={pending}
          onApprove={onApprove}
          onReject={onReject}
        />
      )}

      {ticket.status === 'REJECTED' && (
        <div role="alert" className="alert alert-error">
          <span>
            Rejected
            {ticket.approval_feedback ? `: ${ticket.approval_feedback}` : '.'}
          </span>
        </div>
      )}

      {ticket.status !== 'REJECTED' && ticket.approval_feedback && (
        <div role="status" className="alert alert-success">
          <span>Approval note: {ticket.approval_feedback}</span>
        </div>
      )}

      {resolution && (
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h3 className="card-title">Resolution agent</h3>
            <div>
              <h4 className="font-semibold">Customer response</h4>
              <p className="whitespace-pre-wrap">{resolution.customer_response}</p>
            </div>
            {resolution.troubleshooting_steps.length > 0 && (
              <div>
                <h4 className="font-semibold">Troubleshooting steps</h4>
                <ol className="list list-decimal pl-5">
                  {resolution.troubleshooting_steps.map((step, index) => (
                    <li key={`${step}-${index}`} className="list-row">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {resolution.internal_notes && (
              <div className="collapse collapse-arrow bg-base-200">
                <input type="checkbox" />
                <div className="collapse-title font-semibold">Internal notes</div>
                <div className="collapse-content whitespace-pre-wrap">
                  {resolution.internal_notes}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

function StringList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null

  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="list">
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="list-row">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
