/**
 * Check if Supabase is properly configured
 * Returns false if env vars are missing or not set to actual values
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return false;
  }

  // Check if they're placeholder/empty values
  if (url.startsWith('http') === false || key.length < 20) {
    return false;
  }

  return true;
}
