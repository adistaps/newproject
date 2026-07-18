'use client';

import { createClient } from '@supabase/supabase-js';

/**
 * Create a Supabase client for Client Components
 * Only uses public anon key (never service key on client)
 */
export function createClientSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Supabase configuration missing');
  }

  return createClient(url, anonKey);
}
