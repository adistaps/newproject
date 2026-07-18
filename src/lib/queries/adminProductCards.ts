'use server';

import { getSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

export async function getProductCards() {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('product_cards')
    .select('*')
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching product cards:', error);
    return [];
  }

  return data || [];
}

export async function getProductCard(id: string) {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('product_cards')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching product card:', error);
    return null;
  }

  return data;
}

export async function createProductCard(payload: {
  name: string;
  series_name?: string;
  form_factor?: string;
  capacity_range?: string;
  capacity_va?: number;
  image_url: string;
  datasheet_url?: string;
}) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('product_cards')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/admin/produk-cards');
  return data;
}

export async function updateProductCard(id: string, payload: Partial<typeof payload>) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('product_cards')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  revalidatePath('/admin/produk-cards');
  return data;
}

export async function deleteProductCard(id: string) {
  const supabase = await getSupabaseClient();
  const { error } = await supabase
    .from('product_cards')
    .delete()
    .eq('id', id);

  if (error) throw error;

  revalidatePath('/admin/produk-cards');
}

// Get which pages use this product card
export async function getProductCardPlacements(productCardId: string) {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('product_card_placements')
    .select(`
      *,
      product_cards (*)
    `)
    .eq('product_card_id', productCardId);

  if (error) {
    console.error('Error fetching placements:', error);
    return [];
  }

  return data || [];
}
