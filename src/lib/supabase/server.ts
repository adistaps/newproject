import { createClient } from '@supabase/supabase-js';

/**
 * Create a Supabase client for Server Components and Route Handlers
 * Uses service role key for admin operations (not exposed to client)
 */
export function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error('Supabase configuration missing');
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
    },
  });
}

/**
 * Create a Supabase client for reading data (using anon key)
 * Safe to use in server context
 */
export function createServerReadClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Supabase configuration missing');
  }

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
    },
  });
}
