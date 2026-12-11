import { redirect } from 'next/navigation';
import { getPublishedQuestionnaires } from '@/lib/data-service';
import { shouldShowHomeDirectory } from '@/lib/supabase/config';
import { DirectoryView } from '@/components/DirectoryView';

export const dynamic = 'force-dynamic';

export default async function QuizzHomePage() {
  if (!shouldShowHomeDirectory()) {
    redirect('/quizz/securite-ia');
  }

  const questionnaires = await getPublishedQuestionnaires();
  return <DirectoryView questionnaires={questionnaires} />;
}
