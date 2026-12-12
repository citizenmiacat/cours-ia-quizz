import { SECURITE_IA_QUESTIONNAIRE } from '@/data/securite-ia';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  addLocalSubmissionComment,
  createLocalSubmission,
  readLocalLinkClicks,
  readLocalSubmissions,
  recordLocalLinkClick,
} from '@/lib/local-store';
import type {
  AnswerRecord,
  Language,
  LinkClickSummary,
  Question,
  Questionnaire,
  SubmissionRecord,
  TrackedLinkKey,
} from '@/types/questionnaire';

interface DbQuestionnaireRow {
  id: string;
  slug: string;
  is_published: boolean;
  show_on_home: boolean;
  default_language: Language;
  translations: Questionnaire['translations'];
}

interface DbQuestionRow {
  code: string;
  order_index: number;
  correct_option: 'A' | 'B' | 'C' | 'D';
  translations: Question['translations'];
}

interface DbSubmissionRow {
  id: string;
  questionnaire_slug: string;
  language: Language;
  score: number;
  total_questions: number;
  answers: AnswerRecord[];
  comment: string | null;
  completed_at: string;
}

export async function getPublishedQuestionnaires(): Promise<Questionnaire[]> {
  if (!isSupabaseConfigured()) {
    return [SECURITE_IA_QUESTIONNAIRE];
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data: qRows, error } = await supabase
      .from('questionnaires')
      .select('id, slug, is_published, show_on_home, default_language, translations')
      .eq('is_published', true)
      .order('created_at', { ascending: true });

    if (error || !qRows || qRows.length === 0) {
      return [SECURITE_IA_QUESTIONNAIRE];
    }

    const questionnaires: Questionnaire[] = [];
    for (const row of qRows as DbQuestionnaireRow[]) {
      const { data: questionRows } = await supabase
        .from('questions')
        .select('code, order_index, correct_option, translations')
        .eq('questionnaire_id', row.id)
        .order('order_index', { ascending: true });

      questionnaires.push({
        id: row.id,
        slug: row.slug,
        isPublished: row.is_published,
        showOnHome: row.show_on_home,
        defaultLanguage: row.default_language,
        translations: row.translations,
        questions: ((questionRows || []) as DbQuestionRow[]).map((q) => ({
          code: q.code,
          orderIndex: q.order_index,
          correctOption: q.correct_option,
          translations: q.translations,
        })),
      });
    }

    return questionnaires;
  } catch {
    return [SECURITE_IA_QUESTIONNAIRE];
  }
}

export async function getQuestionnaireBySlug(slug: string): Promise<Questionnaire | null> {
  if (!isSupabaseConfigured()) {
    return slug === SECURITE_IA_QUESTIONNAIRE.slug ? SECURITE_IA_QUESTIONNAIRE : null;
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data: row, error } = await supabase
      .from('questionnaires')
      .select('id, slug, is_published, show_on_home, default_language, translations')
      .eq('slug', slug)
      .eq('is_published', true)
      .single();

    if (error || !row) {
      return slug === SECURITE_IA_QUESTIONNAIRE.slug ? SECURITE_IA_QUESTIONNAIRE : null;
    }

    const typedRow = row as DbQuestionnaireRow;
    const { data: questionRows } = await supabase
      .from('questions')
      .select('code, order_index, correct_option, translations')
      .eq('questionnaire_id', typedRow.id)
      .order('order_index', { ascending: true });

    return {
      id: typedRow.id,
      slug: typedRow.slug,
      isPublished: typedRow.is_published,
      showOnHome: typedRow.show_on_home,
      defaultLanguage: typedRow.default_language,
      translations: typedRow.translations,
      questions: ((questionRows || []) as DbQuestionRow[]).map((q) => ({
        code: q.code,
        orderIndex: q.order_index,
        correctOption: q.correct_option,
        translations: q.translations,
      })),
    };
  } catch {
    return slug === SECURITE_IA_QUESTIONNAIRE.slug ? SECURITE_IA_QUESTIONNAIRE : null;
  }
}

export async function saveCompletedSubmission(input: {
  questionnaireSlug: string;
  language: Language;
  rawAnswers: Record<string, string>;
}): Promise<{ id: string; commentToken: string; score: number; totalQuestions: number }> {
  const questionnaire = await getQuestionnaireBySlug(input.questionnaireSlug);
  if (!questionnaire) {
    throw new Error('Questionnaire not found');
  }

  // Compute score on the server so responses are always verified and consistent
  const answers: AnswerRecord[] = questionnaire.questions.map((question) => {
    const selected = input.rawAnswers[question.code] || '';
    const isCorrect = selected === question.correctOption;
    return {
      questionCode: question.code,
      selected,
      correct: question.correctOption,
      isCorrect,
    };
  });

  const score = answers.filter((a) => a.isCorrect).length;
  const totalQuestions = questionnaire.questions.length;

  if (!isSupabaseConfigured()) {
    const saved = await createLocalSubmission({
      questionnaireSlug: questionnaire.slug,
      language: input.language,
      score,
      totalQuestions,
      answers,
    });
    return { ...saved, score, totalQuestions };
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.rpc('create_anonymous_submission', {
    p_questionnaire_slug: questionnaire.slug,
    p_language: input.language,
    p_score: score,
    p_total_questions: totalQuestions,
    p_answers: answers,
  });

  if (error || !data || !Array.isArray(data) || data.length === 0) {
    throw new Error(error?.message || 'Failed to save submission in Supabase');
  }

  const created = data[0] as { id: string; comment_token: string };
  return {
    id: created.id,
    commentToken: created.comment_token,
    score,
    totalQuestions,
  };
}

export async function attachSubmissionComment(
  submissionId: string,
  token: string,
  comment: string
): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    return addLocalSubmissionComment(submissionId, token, comment);
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.rpc('add_submission_comment', {
    p_submission_id: submissionId,
    p_token: token,
    p_comment: comment,
  });

  if (error) {
    throw new Error(error.message);
  }

  return Boolean(data);
}

export async function getPublicSubmissions(slug?: string): Promise<SubmissionRecord[]> {
  if (!isSupabaseConfigured()) {
    const local = await readLocalSubmissions(slug);
    return local.map((row) => ({ ...row, comment: null }));
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.rpc('get_public_submissions', {
    p_slug: slug ?? null,
  });

  if (error) {
    throw new Error(error.message);
  }

  return ((data || []) as DbSubmissionRow[]).map((row) => ({
    id: row.id,
    questionnaireSlug: row.questionnaire_slug,
    language: row.language,
    score: row.score,
    totalQuestions: row.total_questions,
    answers: row.answers,
    comment: null,
    completedAt: row.completed_at,
  }));
}

interface DbLinkClickRow {
  questionnaire_slug: string;
  link_key: TrackedLinkKey;
  click_count: number | string;
}

export async function recordLinkClick(input: {
  questionnaireSlug: string;
  linkKey: TrackedLinkKey;
  linkUrl: string;
  language: Language;
}): Promise<void> {
  if (!isSupabaseConfigured()) {
    await recordLocalLinkClick(input);
    return;
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.rpc('record_link_click', {
    p_questionnaire_slug: input.questionnaireSlug,
    p_link_key: input.linkKey,
    p_link_url: input.linkUrl,
    p_language: input.language,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function getPublicLinkClicks(slug?: string): Promise<LinkClickSummary[]> {
  if (!isSupabaseConfigured()) {
    return readLocalLinkClicks(slug);
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.rpc('get_public_link_clicks', {
      p_slug: slug ?? null,
    });

    if (error || !Array.isArray(data)) {
      return [];
    }

    return (data as DbLinkClickRow[]).map((row) => ({
      questionnaireSlug: row.questionnaire_slug,
      linkKey: row.link_key,
      clickCount: Number(row.click_count) || 0,
    }));
  } catch {
    return [];
  }
}
