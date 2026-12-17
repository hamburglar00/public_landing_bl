import { LandingConfig } from '@/lib/landing/types';

// Keep public normalization in sync with the Builder reader after Edge Function changes.
const BUILDER_CONFIG_CACHE_VERSION = '5';

export async function getLandingConfig(name: string): Promise<LandingConfig | null> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!baseUrl || !anonKey) {
    throw new Error('Falta la configuración pública de Supabase');
  }

  const url = new URL('/functions/v1/builder-config', baseUrl);
  url.searchParams.set('name', name);
  url.searchParams.set('v', BUILDER_CONFIG_CACHE_VERSION);

  const response = await fetch(url, {
    headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    cache: 'force-cache',
    next: { revalidate: 60, tags: [`landing-config:${name}`] }
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`builder-config respondió ${response.status}`);
  }

  const data = (await response.json()) as LandingConfig;

  if (!data?.name) {
    return null;
  }

  // Cached configuration must not re-enable the field after a rollout change.
  if (data.template7Capture?.playerPassword && process.env.TEMPLATE9_PLAYER_PASSWORD_ENABLED !== 'true') {
    delete data.template7Capture.playerPassword;
  }
  return data;
}
