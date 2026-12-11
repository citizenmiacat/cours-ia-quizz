export interface CommentEmailPayload {
  questionnaireSlug: string;
  language?: string;
  score?: number;
  totalQuestions?: number;
  comment: string;
}

const DEFAULT_RECIPIENT = 'hello@milieme.ch';

export async function forwardCommentToEmail(
  payload: CommentEmailPayload
): Promise<{ delivered: boolean; provider: 'resend' | 'webhook' | 'logged' }> {
  const recipient = process.env.COMMENT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT;
  const resendKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.COMMENT_WEBHOOK_URL;
  const fromAddress =
    process.env.COMMENT_FROM_EMAIL || 'Cours IA Quizz <onboarding@resend.dev>';

  const subject = `[cours-ia.milieme.ch/quizz] Nouveau commentaire anonyme (${payload.questionnaireSlug})`;
  const scoreLine =
    typeof payload.score === 'number' && typeof payload.totalQuestions === 'number'
      ? `Score : ${payload.score}/${payload.totalQuestions}`
      : null;

  const textBody = [
    'Nouveau commentaire / question reçu depuis cours-ia.milieme.ch/quizz :',
    '',
    `Questionnaire : ${payload.questionnaireSlug}`,
    payload.language ? `Langue : ${payload.language.toUpperCase()}` : null,
    scoreLine,
    '',
    'Message :',
    payload.comment,
  ]
    .filter(Boolean)
    .join('\n');

  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        subject,
        text: textBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('Resend email error:', res.status, errText);
      throw new Error('Failed to deliver comment email via Resend');
    }

    return { delivered: true, provider: 'resend' };
  }

  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        _replyto: recipient,
        _subject: subject,
        questionnaire: payload.questionnaireSlug,
        language: payload.language || 'unknown',
        score: scoreLine || 'N/A',
        message: payload.comment,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('Comment webhook error:', res.status, errText);
      throw new Error('Failed to deliver comment via webhook');
    }

    return { delivered: true, provider: 'webhook' };
  }

  // Preview / unconfigured fallback: comment is still stored privately in DB/local store
  console.info(
    `[Private Comment -> ${recipient}] (Configure RESEND_API_KEY or COMMENT_WEBHOOK_URL to send emails automatically)\n${textBody}`
  );
  return { delivered: false, provider: 'logged' };
}
