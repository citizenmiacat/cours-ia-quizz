import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import type {
  AnswerRecord,
  Language,
  LinkClickSummary,
  SubmissionRecord,
  TrackedLinkKey,
} from '@/types/questionnaire';

interface StoredLocalSubmission extends SubmissionRecord {
  commentToken: string;
}

interface StoredLocalLinkClick {
  questionnaireSlug: string;
  linkKey: TrackedLinkKey;
  linkUrl: string;
  language: Language;
  clickedAt: string;
}

const DATA_DIR = path.join(process.cwd(), '.data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');
const LINK_CLICKS_FILE = path.join(DATA_DIR, 'link-clicks.json');

function createInitialDemoSubmissions(): StoredLocalSubmission[] {
  const now = Date.now();
  return [
    {
      id: 'demo-sub-001',
      questionnaireSlug: 'securite-ia',
      language: 'fr',
      score: 13,
      totalQuestions: 15,
      answers: [
        { questionCode: '1A', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '1B', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '2A', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '2B', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '3A', selected: 'A', correct: 'A', isCorrect: true },
        { questionCode: '3B', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '4', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '5', selected: 'A', correct: 'B', isCorrect: false },
        { questionCode: '6', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '7A', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '7B', selected: 'A', correct: 'B', isCorrect: false },
        { questionCode: '8A', selected: 'A', correct: 'A', isCorrect: true },
        { questionCode: '8B', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '9', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '10', selected: 'C', correct: 'C', isCorrect: true },
      ],
      comment:
        'Super clair ! Je ne savais pas que l’IA pouvait oublier le début d’une longue discussion ni se tromper en calcul.',
      commentToken: crypto.randomUUID(),
      completedAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: 'demo-sub-002',
      questionnaireSlug: 'securite-ia',
      language: 'en',
      score: 13,
      totalQuestions: 15,
      answers: [
        { questionCode: '1A', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '1B', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '2A', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '2B', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '3A', selected: 'A', correct: 'A', isCorrect: true },
        { questionCode: '3B', selected: 'A', correct: 'B', isCorrect: false },
        { questionCode: '4', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '5', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '6', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '7A', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '7B', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '8A', selected: 'A', correct: 'A', isCorrect: true },
        { questionCode: '8B', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '9', selected: 'A', correct: 'B', isCorrect: false },
        { questionCode: '10', selected: 'C', correct: 'C', isCorrect: true },
      ],
      comment:
        'Very eye-opening about voice cloning when answering silent calls! Could we do a workshop on password managers next?',
      commentToken: crypto.randomUUID(),
      completedAt: new Date(now - 1000 * 60 * 90).toISOString(),
    },
    {
      id: 'demo-sub-003',
      questionnaireSlug: 'securite-ia',
      language: 'it',
      score: 11,
      totalQuestions: 15,
      answers: [
        { questionCode: '1A', selected: 'B', correct: 'C', isCorrect: false },
        { questionCode: '1B', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '2A', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '2B', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '3A', selected: 'A', correct: 'A', isCorrect: true },
        { questionCode: '3B', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '4', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '5', selected: 'C', correct: 'B', isCorrect: false },
        { questionCode: '6', selected: 'C', correct: 'C', isCorrect: true },
        { questionCode: '7A', selected: 'B', correct: 'C', isCorrect: false },
        { questionCode: '7B', selected: 'A', correct: 'B', isCorrect: false },
        { questionCode: '8A', selected: 'A', correct: 'A', isCorrect: true },
        { questionCode: '8B', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '9', selected: 'B', correct: 'B', isCorrect: true },
        { questionCode: '10', selected: 'C', correct: 'C', isCorrect: true },
      ],
      comment: null,
      commentToken: crypto.randomUUID(),
      completedAt: new Date(now - 1000 * 60 * 25).toISOString(),
    },
  ];
}

async function ensureStoreFile(): Promise<StoredLocalSubmission[]> {
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
    return JSON.parse(raw) as StoredLocalSubmission[];
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const seed = createInitialDemoSubmissions();
    await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(seed, null, 2), 'utf8');
    return seed;
  }
}

export async function readLocalSubmissions(slug?: string): Promise<SubmissionRecord[]> {
  const all = await ensureStoreFile();
  const filtered = slug ? all.filter((s) => s.questionnaireSlug === slug) : all;
  return filtered
    .map(({ commentToken: _unused, ...rest }) => {
      void _unused;
      return rest;
    })
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
}

export async function createLocalSubmission(input: {
  questionnaireSlug: string;
  language: Language;
  score: number;
  totalQuestions: number;
  answers: AnswerRecord[];
}): Promise<{ id: string; commentToken: string }> {
  const all = await ensureStoreFile();
  const id = crypto.randomUUID();
  const commentToken = crypto.randomUUID();
  const entry: StoredLocalSubmission = {
    id,
    commentToken,
    questionnaireSlug: input.questionnaireSlug,
    language: input.language,
    score: input.score,
    totalQuestions: input.totalQuestions,
    answers: input.answers,
    comment: null,
    completedAt: new Date().toISOString(),
  };
  all.unshift(entry);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(all, null, 2), 'utf8');
  return { id, commentToken };
}

export async function addLocalSubmissionComment(
  submissionId: string,
  token: string,
  comment: string
): Promise<boolean> {
  const all = await ensureStoreFile();
  const target = all.find((s) => s.id === submissionId && s.commentToken === token);
  if (!target) return false;
  target.comment = comment.trim().slice(0, 2000);
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(all, null, 2), 'utf8');
  return true;
}

async function ensureLinkClicksFile(): Promise<StoredLocalLinkClick[]> {
  try {
    const raw = await fs.readFile(LINK_CLICKS_FILE, 'utf8');
    return JSON.parse(raw) as StoredLocalLinkClick[];
  } catch {
    return [];
  }
}

export async function recordLocalLinkClick(input: {
  questionnaireSlug: string;
  linkKey: TrackedLinkKey;
  linkUrl: string;
  language: Language;
}): Promise<void> {
  const all = await ensureLinkClicksFile();
  all.push({
    questionnaireSlug: input.questionnaireSlug,
    linkKey: input.linkKey,
    linkUrl: input.linkUrl,
    language: input.language,
    clickedAt: new Date().toISOString(),
  });
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(LINK_CLICKS_FILE, JSON.stringify(all, null, 2), 'utf8');
}

export async function readLocalLinkClicks(slug?: string): Promise<LinkClickSummary[]> {
  const all = await ensureLinkClicksFile();
  const filtered = slug ? all.filter((c) => c.questionnaireSlug === slug) : all;
  const counts = new Map<string, LinkClickSummary>();
  for (const item of filtered) {
    const mapKey = `${item.questionnaireSlug}::${item.linkKey}`;
    const existing = counts.get(mapKey);
    if (existing) {
      existing.clickCount += 1;
    } else {
      counts.set(mapKey, {
        questionnaireSlug: item.questionnaireSlug,
        linkKey: item.linkKey,
        clickCount: 1,
      });
    }
  }
  return Array.from(counts.values());
}
