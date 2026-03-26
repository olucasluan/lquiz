// ============================================================
// LQuiz — Tipos de Analytics e A/B Testing
// ============================================================

export type AnalyticsEventType = 'quiz_started' | 'quiz_completed' | 'quiz_abandoned' | 'question_answered' | 'lead_captured' | 'cta_clicked';

export interface AnalyticsEvent {
  id: string;
  quiz_id: string;
  event_type: AnalyticsEventType;
  question_id?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
  session_id: string;
}

export interface QuizAnalyticsSummary {
  quiz_id: string;
  total_starts: number;
  total_completions: number;
  total_leads: number;
  completion_rate: number;
  conversion_rate: number;
  avg_time_seconds: number;
  dropoff_by_question: Record<string, number>;
  answer_distribution: Record<string, Record<string, number>>;
}

export interface DashboardMetric {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
}

// A/B Testing
export type ABTestStatus = 'running' | 'paused' | 'completed';

export interface ABTest {
  id: string;
  quiz_id: string;
  name: string;
  status: ABTestStatus;
  traffic_split: number; // percentual para variante A (ex: 50)
  created_at: string;
  variants: ABTestVariant[];
}

export interface ABTestVariant {
  id: string;
  ab_test_id: string;
  variant_label: string; // "A", "B"
  headline: string;
  views: number;
  leads: number;
  conversion_rate: number;
  is_winner: boolean;
}
