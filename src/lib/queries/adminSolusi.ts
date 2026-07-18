'use server';

import { getSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

// Solution Categories & Products
export async function getSolutionStructure() {
  if (!isSupabaseConfigured()) {
    return { categories: [], products: [] };
  }

  const supabase = await getSupabaseClient();
  
  const [categoriesResult, productsResult] = await Promise.all([
    supabase.from('solution_categories').select('*').order('sort_order', { ascending: true }),
    supabase.from('solution_products').select('*').order('sort_order', { ascending: true }),
  ]);

  return {
    categories: categoriesResult.data || [],
    products: productsResult.data || [],
  };
}

export async function getSolutionProduct(slug: string) {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('solution_products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data;
}

export async function getProductIndustryPages(productId: string) {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('product_industry_pages')
    .select('*')
    .eq('product_id', productId)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching industry pages:', error);
    return [];
  }

  return data || [];
}

// Page Client Logos
export async function getPageClientLogos(pageType: 'product' | 'industry_page', pageId: string) {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('page_client_logos')
    .select('*')
    .eq('page_type', pageType)
    .eq('page_id', pageId)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching page logos:', error);
    return [];
  }

  return data || [];
}

export async function addPageClientLogo(payload: {
  page_type: 'product' | 'industry_page';
  page_id: string;
  name?: string;
  image_url: string;
  sort_order?: number;
}) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('page_client_logos')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updatePageClientLogo(id: string, payload: Partial<typeof payload>) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('page_client_logos')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deletePageClientLogo(id: string) {
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from('page_client_logos')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// Page Portfolio Items
export async function getPagePortfolioItems(pageType: 'product' | 'industry_page', pageId: string) {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('page_portfolio_items')
    .select('*')
    .eq('page_type', pageType)
    .eq('page_id', pageId)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching portfolio:', error);
    return [];
  }

  return data || [];
}

export async function addPagePortfolioItem(payload: {
  page_type: 'product' | 'industry_page';
  page_id: string;
  title?: string;
  image_url: string;
  sort_order?: number;
}) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('page_portfolio_items')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Page Downloads
export async function getPageDownloads(pageType: 'product' | 'industry_page', pageId: string) {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('page_downloads')
    .select('*')
    .eq('page_type', pageType)
    .eq('page_id', pageId)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching downloads:', error);
    return [];
  }

  return data || [];
}

export async function addPageDownload(payload: {
  page_type: 'product' | 'industry_page';
  page_id: string;
  label: string;
  file_url: string;
  sort_order?: number;
}) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('page_downloads')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Product Card Placements
export async function getProductCardPlacements(pageType: 'product' | 'industry_page', pageId: string) {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('product_card_placements')
    .select('*, product_cards(*)')
    .eq('page_type', pageType)
    .eq('page_id', pageId)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching placements:', error);
    return [];
  }

  return data || [];
}

export async function addProductCardPlacement(payload: {
  product_card_id: string;
  page_type: 'product' | 'industry_page';
  page_id: string;
  sort_order?: number;
}) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('product_card_placements')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteProductCardPlacement(id: string) {
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from('product_card_placements')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
