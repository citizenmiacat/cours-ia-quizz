import { NextResponse } from 'next/server';
import { saveCompletedSubmission } from '@/lib/data-service';
import type { Language } from '@/types/questionnaire';

const VALID_LANGUAGES: Language[] = ['fr', 'en', 'es', 'it'];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      questionnaireSlug?: string;
      language?: string;
      answers?: Record<string, string>;
    };

    const slug = body.questionnaireSlug?.trim();
    const language = body.language as Language;
    const answers = body.answers;

    if (!slug || !VALID_LANGUAGES.includes(language) || !answers || typeof answers !== 'object') {
      return NextResponse.json({ error: 'Invalid submission payload.' }, { status: 400 });
    }

    const saved = await saveCompletedSubmission({
      questionnaireSlug: slug,
      language,
      rawAnswers: answers,
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error('Error saving submission:', error);
    return NextResponse.json({ error: 'Unable to save submission.' }, { status: 500 });
  }
}
