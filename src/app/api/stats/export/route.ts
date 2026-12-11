import { NextResponse } from 'next/server';
import { getPublicSubmissions, getQuestionnaireBySlug } from '@/lib/data-service';

function escapeCsv(value: string | number | null | undefined): string {
  const str = value == null ? '' : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug') || 'securite-ia';
  const questionnaire = await getQuestionnaireBySlug(slug);
  const submissions = await getPublicSubmissions(slug);

  const questionCodes = questionnaire ? questionnaire.questions.map((q) => q.code) : [];
  // Private comments are intentionally excluded from the public CSV export
  const header = [
    'id',
    'completed_at',
    'questionnaire_slug',
    'language',
    'score',
    'total_questions',
    'score_percent',
    ...questionCodes.map((code) => `Q_${code}`),
  ];

  const rows = submissions.map((sub) => {
    const answerMap = new Map(sub.answers.map((a) => [a.questionCode, a]));
    const percent = Math.round((sub.score / Math.max(sub.totalQuestions, 1)) * 100);
    return [
      sub.id,
      sub.completedAt,
      sub.questionnaireSlug,
      sub.language,
      sub.score,
      sub.totalQuestions,
      `${percent}%`,
      ...questionCodes.map((code) => {
        const ans = answerMap.get(code);
        if (!ans) return '';
        return `${ans.selected} (${ans.isCorrect ? 'OK' : 'X'})`;
      }),
    ]
      .map(escapeCsv)
      .join(',');
  });

  // Prefix UTF-8 BOM so Excel opens French/Spanish/Italian accents cleanly
  const csv = '\uFEFF' + [header.map(escapeCsv).join(','), ...rows].join('\n');

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="cours-ia-${slug}-statistiques.csv"`,
    },
  });
}
