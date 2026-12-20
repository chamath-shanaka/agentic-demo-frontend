import { useState, type FormEvent } from 'react'

interface TicketFormProps {
  disabled: boolean
  submitting: boolean
  onSubmit: (title: string, description: string) => Promise<void>
}

export function TicketForm({ disabled, submitting, onSubmit }: TicketFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextTitle = title.trim()
    const nextDescription = description.trim()

    if (nextTitle.length < 3 || nextTitle.length > 200) {
      setError('Title must be between 3 and 200 characters.')
      return
    }
    if (nextDescription.length < 10) {
      setError('Description must be at least 10 characters.')
      return
    }

    setError(null)
    try {
      await onSubmit(nextTitle, nextDescription)
    } catch {
      return
    }
    setTitle('')
    setDescription('')
  }

  return (
    <form className="card bg-base-100 shadow-sm" onSubmit={handleSubmit}>
      <div className="card-body">
        <h2 className="card-title">New ticket</h2>
        <p className="text-sm opacity-70">
          Submitting runs the triage agent, then the investigation agent. You approve before resolution.
        </p>

        <fieldset className="fieldset">
          <label className="label" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            className="input w-full"
            value={title}
            maxLength={200}
            disabled={disabled}
            placeholder="Session expires on refresh"
            onChange={(event) => setTitle(event.target.value)}
          />
        </fieldset>

        <fieldset className="fieldset">
          <label className="label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            className="textarea w-full"
            rows={5}
            value={description}
            disabled={disabled}
            placeholder="What happened, when it started, and what you already tried."
            onChange={(event) => setDescription(event.target.value)}
          />
        </fieldset>

        {error && (
          <div role="alert" className="alert alert-error">
            <span>{error}</span>
          </div>
        )}

        <div className="card-actions justify-end">
          <button className="btn btn-primary" type="submit" disabled={disabled}>
            {submitting && <span className="loading loading-spinner" />}
            Submit ticket
          </button>
        </div>
      </div>
    </form>
  )
}
