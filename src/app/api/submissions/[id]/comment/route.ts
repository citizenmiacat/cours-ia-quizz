import { NextResponse } from 'next/server';
import { attachSubmissionComment } from '@/lib/data-service';
import { forwardCommentToEmail } from '@/lib/email';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as {
      token?: string;
      comment?: string;
      questionnaireSlug?: string;
      language?: string;
      score?: number;
      totalQuestions?: number;
    };

    const token = body.token?.trim();
    const comment = body.comment?.trim();

    if (!id || !token || !comment) {
      return NextResponse.json({ error: 'Missing comment or token.' }, { status: 400 });
    }

    // 1. Store privately in Supabase (never visible on the public statistics page)
    const updated = await attachSubmissionComment(id, token, comment);
    if (!updated) {
      return NextResponse.json({ error: 'Invalid submission token.' }, { status: 403 });
    }

    // 2. Forward comment directly to hello@milieme.ch
    try {
      await forwardCommentToEmail({
        questionnaireSlug: body.questionnaireSlug || 'securite-ia',
        language: body.language,
        score: body.score,
        totalQuestions: body.totalQuestions,
        comment,
      });
    } catch (emailErr) {
      // Do not fail the user's confirmation if the comment was safely saved privately
      console.error('Comment saved privately, but email forwarding failed:', emailErr);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error saving comment:', error);
    return NextResponse.json({ error: 'Unable to save comment.' }, { status: 500 });
  }
}
