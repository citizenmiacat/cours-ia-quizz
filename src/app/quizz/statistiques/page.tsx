import type { Metadata } from 'next';
import {
  getPublicLinkClicks,
  getPublicSubmissions,
  getPublishedQuestionnaires,
} from '@/lib/data-service';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { StatsDashboard } from '@/components/StatsDashboard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Statistiques — Cours IA (cours-ia.milieme.ch/quizz)',
  description: 'Statistiques anonymes des questionnaires interactifs.',
};

export default async function QuizzStatistiquesPage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  const { slug } = await searchParams;
  const [questionnaires, submissions, linkClicks] = await Promise.all([
    getPublishedQuestionnaires(),
    getPublicSubmissions(),
    getPublicLinkClicks(),
  ]);

  return (
    <StatsDashboard
      mode={isSupabaseConfigured() ? 'supabase' : 'preview'}
      initialSlug={slug}
      questionnaires={questionnaires}
      submissions={submissions}
      linkClicks={linkClicks}
    />
  );
}
