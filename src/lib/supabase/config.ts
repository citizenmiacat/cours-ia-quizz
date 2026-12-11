export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      anonKey &&
      url.startsWith('http') &&
      !url.includes('your-project') &&
      anonKey.length > 20
  );
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://cours-ia.milieme.ch';
}

export function shouldShowHomeDirectory(): boolean {
  return process.env.NEXT_PUBLIC_SHOW_HOME_DIRECTORY === 'true';
}
