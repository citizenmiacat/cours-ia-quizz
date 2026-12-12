import { NextResponse } from 'next/server';
import { recordLinkClick } from '@/lib/data-service';
import type { Language, TrackedLinkKey } from '@/types/questionnaire';

const ALLOWED_LINK_KEYS = new Set<TrackedLinkKey>([
  'rts_article',
  'ofcs_guide',
  'upcge_site',
  'share_email',
  'share_whatsapp',
  'share_copy_link',
]);

const ALLOWED_LANGUAGES = new Set<Language>(['fr', 'en', 'es', 'it']);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      questionnaireSlug?: string;
      linkKey?: string;
      linkUrl?: string;
      language?: string;
    };

    const questionnaireSlug =
      typeof body.questionnaireSlug === 'string' && body.questionnaireSlug.trim()
        ? body.questionnaireSlug.trim().slice(0, 100)
        : 'securite-ia';

    if (!body.linkKey || !ALLOWED_LINK_KEYS.has(body.linkKey as TrackedLinkKey)) {
      return NextResponse.json({ error: 'Invalid linkKey' }, { status: 400 });
    }

    const language: Language =
      body.language && ALLOWED_LANGUAGES.has(body.language as Language)
        ? (body.language as Language)
        : 'fr';

    const linkUrl = typeof body.linkUrl === 'string' ? body.linkUrl.slice(0, 500) : '';

    await recordLinkClick({
      questionnaireSlug,
      linkKey: body.linkKey as TrackedLinkKey,
      linkUrl,
      language,
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error('POST /api/link-clicks error:', error);
    return NextResponse.json({ error: 'Could not record link click' }, { status: 500 });
  }
}
