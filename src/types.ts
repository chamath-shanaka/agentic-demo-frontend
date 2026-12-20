export interface TriageResult {
  category: string
  severity: string
  summary: string
  key_details: string[]
}

export interface InvestigationResult {
  likely_causes: string[]
  recommended_solution: string
  evidence: string[]
  confidence: number
}

export interface ResolutionResult {
  customer_response: string
  internal_notes: string
  troubleshooting_steps: string[]
}

export interface Ticket {
  id: number
  title: string
  description: string
  status: string
  triage_result: TriageResult | null
  investigation_result: InvestigationResult | null
  resolution_result: ResolutionResult | null
  approval_feedback: string | null
  created_at: string | null
}
