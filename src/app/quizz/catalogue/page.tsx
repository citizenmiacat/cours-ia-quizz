import { getPublishedQuestionnaires } from '@/lib/data-service';
import { DirectoryView } from '@/components/DirectoryView';

export const dynamic = 'force-dynamic';

export default async function QuizzCataloguePage() {
  const questionnaires = await getPublishedQuestionnaires();
  return <DirectoryView questionnaires={questionnaires} />;
}
