// ============================================================
// LQuiz — Tipos de Leads e Respostas
// ============================================================

export interface Lead {
  id: string;
  quiz_id: string;
  name: string;
  email: string;
  phone?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  outcome_id?: string;
  total_score: number;
  created_at: string;
  ip_address?: string;
  user_agent?: string;
}

export interface QuizResponse {
  id: string;
  quiz_id: string;
  lead_id: string;
  started_at: string;
  completed_at?: string;
  is_complete: boolean;
  total_score: number;
}

export interface QuizResponseAnswer {
  id: string;
  response_id: string;
  question_id: string;
  option_id?: string;
  text_value?: string;
  score: number;
}

export interface LeadTableRow {
  name: string;
  email: string;
  source: string;
  date: string;
  score?: number;
  outcome?: string;
}
