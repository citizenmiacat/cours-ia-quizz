import { redirect } from 'next/navigation';

export default function LegacyDirectoryRedirect() {
  redirect('/quizz/catalogue');
}
