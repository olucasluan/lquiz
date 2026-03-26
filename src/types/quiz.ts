// ============================================================
// LQuiz — Tipos de Quiz, Perguntas, Opções, Outcomes e Lógica
// ============================================================

export type QuizStatus = 'draft' | 'published' | 'archived';
export type QuestionType = 'multiple_choice' | 'single_choice' | 'image_choice' | 'text' | 'slider' | 'rating';
export type DeployMode = 'fullpage' | 'embed' | 'popup';

export interface Quiz {
  id: string;
  title: string;
  slug: string;
  description?: string;
  status: QuizStatus;
  deploy_mode: DeployMode;
  theme: QuizTheme;
  lead_form_config: LeadFormConfig;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export interface QuizTheme {
  primary_color: string;
  secondary_color: string;
  background_color: string;
  font_family?: string;
  logo_url?: string;
  show_progress_bar: boolean;
  show_question_number: boolean;
}

export interface QuizPage {
  id: string;
  quiz_id: string;
  title: string;
  order: number;
  page_type: 'questions' | 'lead_form' | 'results';
}

export interface QuizQuestion {
  id: string;
  page_id: string;
  quiz_id: string;
  text: string;
  description?: string;
  type: QuestionType;
  required: boolean;
  media_url?: string;
  order: number;
  options: QuizOption[];
}

export interface QuizOption {
  id: string;
  question_id: string;
  text: string;
  image_url?: string;
  score: number;
  next_page_id?: string; // para branching/lógica condicional
  order: number;
}

export interface QuizOutcome {
  id: string;
  quiz_id: string;
  title: string;
  description: string;
  min_score: number;
  max_score: number;
  cta_text?: string;
  cta_url?: string;
  image_url?: string;
}

export interface QuizLogicRule {
  id: string;
  quiz_id: string;
  source_question_id: string;
  condition: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than';
  value: string;
  target_page_id: string;
}

export interface LeadFormConfig {
  headline: string;
  subheadline: string;
  fields: LeadFormField[];
  position: 'before_results' | 'after_results';
  required: boolean;
}

export interface LeadFormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'select';
  required: boolean;
  placeholder?: string;
}

// Estado de resposta do quiz em andamento
export interface QuizSession {
  quiz_id: string;
  current_page_index: number;
  answers: Record<string, QuizAnswer>;
  started_at: string;
  total_score: number;
}

export interface QuizAnswer {
  question_id: string;
  option_id?: string;
  text_value?: string;
  score: number;
}
