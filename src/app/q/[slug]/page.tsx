import { redirect } from 'next/navigation';

export default async function LegacyQuizRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/quizz/${slug}`);
}
