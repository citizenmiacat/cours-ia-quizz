export type Language = 'fr' | 'en' | 'es' | 'it';

export type ThemeMode = 'light' | 'dark' | 'high-contrast';

export interface LocalizedLink {
  label: string;
  url: string;
}

export interface QuestionOption {
  key: 'A' | 'B' | 'C' | 'D';
  label: string;
}

export interface LocalizedQuestionContent {
  theme: string;
  context?: string;
  prompt: string;
  options: QuestionOption[];
  explanationTitle?: string;
  explanationParagraphs: string[];
  links?: LocalizedLink[];
}

export interface Question {
  code: string;
  orderIndex: number;
  correctOption: 'A' | 'B' | 'C' | 'D';
  translations: Record<Language, LocalizedQuestionContent>;
}

export interface ScoreBand {
  minPercent: number;
  title: string;
  message: string;
}

export interface LocalizedQuestionnaireMeta {
  title: string;
  shortTitle: string;
  subtitle: string;
  introNote: string;
  estimatedMinutes: number;
  scoreBands: ScoreBand[];
  closingReminder: {
    title: string;
    body: string;
  };
  ofcsGuide: {
    title: string;
    intro: string;
    linkLabel: string;
    linkUrl: string;
    steps: string[];
  };
  announcement: {
    title: string;
    paragraphs: string[];
    linkLabel: string;
    linkUrl: string;
  };
}

export interface Questionnaire {
  id?: string;
  slug: string;
  isPublished: boolean;
  showOnHome: boolean;
  defaultLanguage: Language;
  translations: Record<Language, LocalizedQuestionnaireMeta>;
  questions: Question[];
}

export interface AnswerRecord {
  questionCode: string;
  selected: string;
  correct: string;
  isCorrect: boolean;
}

export interface SubmissionRecord {
  id: string;
  questionnaireSlug: string;
  language: Language;
  score: number;
  totalQuestions: number;
  answers: AnswerRecord[];
  comment: string | null;
  completedAt: string;
}

export interface QuestionStat {
  code: string;
  orderIndex: number;
  theme: string;
  prompt: string;
  correctOption: string;
  attempts: number;
  correctCount: number;
  accuracyPercent: number;
  choiceDistribution: Record<string, number>;
}

export type TrackedLinkKey =
  | 'rts_article'
  | 'ofcs_guide'
  | 'upcge_site'
  | 'share_email'
  | 'share_whatsapp'
  | 'share_copy_link';

export interface LinkClickSummary {
  questionnaireSlug: string;
  linkKey: TrackedLinkKey;
  clickCount: number;
}
