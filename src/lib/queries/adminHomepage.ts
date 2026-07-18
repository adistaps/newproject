'use server';

import { getSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

// Hero Slides
export async function getHeroSlides() {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('hero_slides')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching hero slides:', error);
    return [];
  }

  return data || [];
}

export async function createHeroSlide(payload: {
  title: string;
  subtitle?: string;
  image_url: string;
  cta_text?: string;
  cta_link?: string;
  sort_order?: number;
  status?: string;
}) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('hero_slides')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/');
  return data;
}

export async function updateHeroSlide(id: string, payload: Partial<typeof payload>) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('hero_slides')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/');
  return data;
}

export async function deleteHeroSlide(id: string) {
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from('hero_slides')
    .delete()
    .eq('id', id);

  if (error) throw error;

  revalidatePath('/');
}

// Stat Counters
export async function getStatCounters(pageContext = 'homepage') {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('stat_counters')
    .select('*')
    .eq('page_context', pageContext)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching stat counters:', error);
    return [];
  }

  return data || [];
}

export async function createStatCounter(payload: {
  page_context?: string;
  label: string;
  value: string;
  icon?: string;
  sort_order?: number;
}) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('stat_counters')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/');
  return data;
}

export async function updateStatCounter(id: string, payload: Partial<typeof payload>) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('stat_counters')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/');
  return data;
}

export async function deleteStatCounter(id: string) {
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from('stat_counters')
    .delete()
    .eq('id', id);

  if (error) throw error;

  revalidatePath('/');
}

// Certifications
export async function getCertifications() {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('certifications')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching certifications:', error);
    return [];
  }

  return data || [];
}

export async function createCertification(payload: {
  title: string;
  image_url: string;
  link?: string;
  sort_order?: number;
}) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('certifications')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/');
  return data;
}

export async function updateCertification(id: string, payload: Partial<typeof payload>) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('certifications')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/');
  return data;
}

export async function deleteCertification(id: string) {
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from('certifications')
    .delete()
    .eq('id', id);

  if (error) throw error;

  revalidatePath('/');
}

// Site Content (Visi, Misi, etc)
export async function getSiteContent(key: string) {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('site_content')
    .select('*')
    .eq('key', key)
    .single();

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching site content:', error);
  }

  return data || null;
}

export async function updateSiteContent(key: string, value: string) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('site_content')
    .upsert({ key, value, updated_at: new Date().toISOString() })
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/');
  return data;
}
