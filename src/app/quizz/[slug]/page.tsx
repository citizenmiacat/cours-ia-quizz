import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getQuestionnaireBySlug } from '@/lib/data-service';
import { getSiteUrl } from '@/lib/supabase/config';
import { QuestionnairePlayer } from '@/components/QuestionnairePlayer';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const questionnaire = await getQuestionnaireBySlug(slug);
  if (!questionnaire) {
    return { title: 'Questionnaire introuvable — Cours IA' };
  }

  return {
    title: `${questionnaire.translations.fr.title} — Cours IA`,
    description: questionnaire.translations.fr.subtitle,
  };
}

export default async function QuizzSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const questionnaire = await getQuestionnaireBySlug(slug);

  if (!questionnaire) {
    notFound();
  }

  return (
    <QuestionnairePlayer
      questionnaire={questionnaire}
      publicBaseUrl={getSiteUrl()}
    />
  );
}
