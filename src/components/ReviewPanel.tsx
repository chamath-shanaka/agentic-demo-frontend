import { useState } from 'react'

interface ReviewPanelProps {
  pending: 'approve' | 'reject' | null
  onApprove: (feedback: string) => void
  onReject: (feedback: string) => void
}

export function ReviewPanel({ pending, onApprove, onReject }: ReviewPanelProps) {
  const [feedback, setFeedback] = useState('')

  return (
    <div className="card bg-base-100 shadow-sm border border-warning">
      <div className="card-body">
        <h2 className="card-title">Human approval</h2>
        <p className="text-sm opacity-70">
          The resolution agent runs only after approval. Rejection stops the workflow.
        </p>
        <fieldset className="fieldset">
          <label className="label" htmlFor="feedback">
            Feedback
          </label>
          <textarea
            id="feedback"
            className="textarea w-full"
            rows={3}
            value={feedback}
            disabled={pending !== null}
            placeholder="Optional note stored with the decision"
            onChange={(event) => setFeedback(event.target.value)}
          />
        </fieldset>
        <div className="card-actions justify-end">
          <button
            type="button"
            className="btn btn-outline btn-error"
            disabled={pending !== null}
            onClick={() => onReject(feedback)}
          >
            {pending === 'reject' && <span className="loading loading-spinner" />}
            Reject
          </button>
          <button
            type="button"
            className="btn btn-success"
            disabled={pending !== null}
            onClick={() => onApprove(feedback)}
          >
            {pending === 'approve' && <span className="loading loading-spinner" />}
            Approve
          </button>
        </div>
      </div>
    </div>
  )
}
