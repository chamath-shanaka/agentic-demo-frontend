import type { Ticket } from './types'

const STEP_NAMES = ['Triage', 'Investigation', 'Approval', 'Resolution']

export function statusLabel(status: string): string {
  switch (status) {
    case 'NEW':
      return 'New'
    case 'TRIAGING':
      return 'Triaging'
    case 'INVESTIGATING':
      return 'Investigating'
    case 'AWAITING_APPROVAL':
      return 'Awaiting approval'
    case 'RESOLVING':
      return 'Resolving'
    case 'COMPLETED':
      return 'Completed'
    case 'REJECTED':
      return 'Rejected'
    case 'FAILED':
      return 'Failed'
    default:
      return status
  }
}

export function statusBadgeClass(status: string): string {
  switch (status) {
    case 'AWAITING_APPROVAL':
      return 'badge badge-warning'
    case 'COMPLETED':
      return 'badge badge-success'
    case 'REJECTED':
    case 'FAILED':
      return 'badge badge-error'
    case 'TRIAGING':
    case 'INVESTIGATING':
    case 'RESOLVING':
      return 'badge badge-info'
    default:
      return 'badge badge-ghost'
  }
}

export function severityBadgeClass(severity: string): string {
  switch (severity) {
    case 'low':
      return 'badge badge-success'
    case 'medium':
      return 'badge badge-warning'
    case 'high':
    case 'critical':
      return 'badge badge-error'
    default:
      return 'badge'
  }
}

export function flowSteps(ticket: Ticket): { name: string; className: string }[] {
  let classes: string[]

  switch (ticket.status) {
    case 'NEW':
    case 'TRIAGING':
      classes = ['step step-info', 'step', 'step', 'step']
      break
    case 'INVESTIGATING':
      classes = ['step step-primary', 'step step-info', 'step', 'step']
      break
    case 'AWAITING_APPROVAL':
      classes = ['step step-primary', 'step step-primary', 'step step-warning', 'step']
      break
    case 'REJECTED':
      classes = ['step step-primary', 'step step-primary', 'step step-error', 'step']
      break
    case 'RESOLVING':
      classes = ['step step-primary', 'step step-primary', 'step step-primary', 'step step-info']
      break
    case 'COMPLETED':
      classes = ['step step-primary', 'step step-primary', 'step step-primary', 'step step-primary']
      break
    case 'FAILED':
      if (ticket.investigation_result && ticket.approval_feedback) {
        classes = ['step step-primary', 'step step-primary', 'step step-primary', 'step step-error']
      } else if (ticket.triage_result) {
        classes = ['step step-primary', 'step step-error', 'step', 'step']
      } else {
        classes = ['step step-error', 'step', 'step', 'step']
      }
      break
    default:
      classes = ['step', 'step', 'step', 'step']
  }

  return STEP_NAMES.map((name, index) => ({ name, className: classes[index] }))
}

export function formatWhen(value: string | null): string {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString()
}
