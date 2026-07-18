import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createServerReadClient } from '@/lib/supabase/server';
import { mockHomepageContent } from '@/lib/mock/homepage';
import type { HomepageContent } from '@/lib/types';

/**
 * Get homepage content
 * Falls back to mock data if Supabase is not configured or if there's an error
 */
export async function getHomepageContent(): Promise<HomepageContent> {
  // Check if Supabase is configured
  if (!isSupabaseConfigured()) {
    console.log('[homepage] Supabase not configured, using mock data');
    return mockHomepageContent;
  }

  try {
    // Fetch from Supabase when configured
    // TODO: Implement actual Supabase queries here
    // For now, return mock data as fallback
    return mockHomepageContent;
  } catch (error) {
    console.error('[homepage] Error fetching from Supabase, falling back to mock:', error);
    return mockHomepageContent;
  }
}
