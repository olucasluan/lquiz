import { create } from 'zustand';
import type { QuizPage, QuizQuestion, QuizOption, QuizOutcome, QuizTheme, QuizStatus, QuestionType } from '@/types/quiz';

// ============================================================
// LQuiz Builder Store — Estado global do Quiz Builder
// ============================================================

interface BuilderState {
  // Quiz metadata
  quizId: string | null;
  quizTitle: string;
  quizSlug: string;
  quizStatus: QuizStatus;
  quizTheme: QuizTheme;

  // Structure
  pages: QuizPage[];
  questions: QuizQuestion[];
  outcomes: QuizOutcome[];

  // UI state
  activePageId: string | null;
  activeQuestionId: string | null;
  isDirty: boolean;
  isSaving: boolean;

  // Quiz actions
  setQuizTitle: (title: string) => void;
  setQuizStatus: (status: QuizStatus) => void;
  setQuizTheme: (theme: Partial<QuizTheme>) => void;

  // Page actions
  addPage: (title: string, pageType?: QuizPage['page_type']) => void;
  updatePage: (id: string, updates: Partial<QuizPage>) => void;
  removePage: (id: string) => void;
  reorderPages: (fromIndex: number, toIndex: number) => void;
  setActivePage: (id: string | null) => void;

  // Question actions
  addQuestion: (pageId: string, text: string, type: QuestionType) => void;
  updateQuestion: (id: string, updates: Partial<QuizQuestion>) => void;
  removeQuestion: (id: string) => void;
  setActiveQuestion: (id: string | null) => void;

  // Option actions
  addOption: (questionId: string, text: string, score?: number) => void;
  updateOption: (questionId: string, optionId: string, updates: Partial<QuizOption>) => void;
  removeOption: (questionId: string, optionId: string) => void;

  // Outcome actions
  addOutcome: (title: string, description: string, minScore: number, maxScore: number) => void;
  updateOutcome: (id: string, updates: Partial<QuizOutcome>) => void;
  removeOutcome: (id: string) => void;

  // Utility
  resetBuilder: () => void;
  markClean: () => void;
}

const DEFAULT_THEME: QuizTheme = {
  primary_color: '#7928ca',
  secondary_color: '#ff0080',
  background_color: '#ffffff',
  show_progress_bar: true,
  show_question_number: true,
};

export const useBuilderStore = create<BuilderState>((set) => ({
  // Initial state
  quizId: null,
  quizTitle: '',
  quizSlug: '',
  quizStatus: 'draft',
  quizTheme: DEFAULT_THEME,
  pages: [],
  questions: [],
  outcomes: [],
  activePageId: null,
  activeQuestionId: null,
  isDirty: false,
  isSaving: false,

  // Quiz actions
  setQuizTitle: (title) => set({ quizTitle: title, quizSlug: title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''), isDirty: true }),
  setQuizStatus: (status) => set({ quizStatus: status, isDirty: true }),
  setQuizTheme: (theme) => set((state) => ({ quizTheme: { ...state.quizTheme, ...theme }, isDirty: true })),

  // Page actions
  addPage: (title, pageType = 'questions') => set((state) => {
    const newPage: QuizPage = {
      id: crypto.randomUUID(),
      quiz_id: state.quizId || '',
      title,
      order: state.pages.length,
      page_type: pageType,
    };
    return { pages: [...state.pages, newPage], activePageId: newPage.id, isDirty: true };
  }),

  updatePage: (id, updates) => set((state) => ({
    pages: state.pages.map((p) => p.id === id ? { ...p, ...updates } : p),
    isDirty: true,
  })),

  removePage: (id) => set((state) => ({
    pages: state.pages.filter((p) => p.id !== id).map((p, i) => ({ ...p, order: i })),
    questions: state.questions.filter((q) => q.page_id !== id),
    activePageId: state.activePageId === id ? null : state.activePageId,
    isDirty: true,
  })),

  reorderPages: (fromIndex, toIndex) => set((state) => {
    const newPages = [...state.pages];
    const [moved] = newPages.splice(fromIndex, 1);
    newPages.splice(toIndex, 0, moved);
    return { pages: newPages.map((p, i) => ({ ...p, order: i })), isDirty: true };
  }),

  setActivePage: (id) => set({ activePageId: id }),

  // Question actions
  addQuestion: (pageId, text, type) => set((state) => {
    const pageQuestions = state.questions.filter((q) => q.page_id === pageId);
    const newQuestion: QuizQuestion = {
      id: crypto.randomUUID(),
      page_id: pageId,
      quiz_id: state.quizId || '',
      text,
      type,
      required: true,
      order: pageQuestions.length,
      options: type === 'multiple_choice' || type === 'single_choice'
        ? [
          { id: crypto.randomUUID(), question_id: '', text: 'Opção 1', score: 0, order: 0 },
          { id: crypto.randomUUID(), question_id: '', text: 'Opção 2', score: 0, order: 1 },
        ]
        : [],
    };
    return { questions: [...state.questions, newQuestion], activeQuestionId: newQuestion.id, isDirty: true };
  }),

  updateQuestion: (id, updates) => set((state) => ({
    questions: state.questions.map((q) => q.id === id ? { ...q, ...updates } : q),
    isDirty: true,
  })),

  removeQuestion: (id) => set((state) => ({
    questions: state.questions.filter((q) => q.id !== id),
    activeQuestionId: state.activeQuestionId === id ? null : state.activeQuestionId,
    isDirty: true,
  })),

  setActiveQuestion: (id) => set({ activeQuestionId: id }),

  // Option actions
  addOption: (questionId, text, score = 0) => set((state) => ({
    questions: state.questions.map((q) => {
      if (q.id !== questionId) return q;
      const newOption: QuizOption = {
        id: crypto.randomUUID(),
        question_id: questionId,
        text,
        score,
        order: q.options.length,
      };
      return { ...q, options: [...q.options, newOption] };
    }),
    isDirty: true,
  })),

  updateOption: (questionId, optionId, updates) => set((state) => ({
    questions: state.questions.map((q) => {
      if (q.id !== questionId) return q;
      return { ...q, options: q.options.map((o) => o.id === optionId ? { ...o, ...updates } : o) };
    }),
    isDirty: true,
  })),

  removeOption: (questionId, optionId) => set((state) => ({
    questions: state.questions.map((q) => {
      if (q.id !== questionId) return q;
      return { ...q, options: q.options.filter((o) => o.id !== optionId) };
    }),
    isDirty: true,
  })),

  // Outcome actions
  addOutcome: (title, description, minScore, maxScore) => set((state) => {
    const newOutcome: QuizOutcome = {
      id: crypto.randomUUID(),
      quiz_id: state.quizId || '',
      title,
      description,
      min_score: minScore,
      max_score: maxScore,
    };
    return { outcomes: [...state.outcomes, newOutcome], isDirty: true };
  }),

  updateOutcome: (id, updates) => set((state) => ({
    outcomes: state.outcomes.map((o) => o.id === id ? { ...o, ...updates } : o),
    isDirty: true,
  })),

  removeOutcome: (id) => set((state) => ({
    outcomes: state.outcomes.filter((o) => o.id !== id),
    isDirty: true,
  })),

  // Utility
  resetBuilder: () => set({
    quizId: null,
    quizTitle: '',
    quizSlug: '',
    quizStatus: 'draft',
    quizTheme: DEFAULT_THEME,
    pages: [],
    questions: [],
    outcomes: [],
    activePageId: null,
    activeQuestionId: null,
    isDirty: false,
    isSaving: false,
  }),

  markClean: () => set({ isDirty: false }),
}));
