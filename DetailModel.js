import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

export async function fetchProduct(id) {
  const url = `${SUPABASE_URL}/rest/v1/products?select=*&id=eq.${encodeURIComponent(id)}`;
  const res = await fetch(url, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } });
  if (!res.ok) throw new Error(`Could not load station (${res.status})`);
  return await res.json(); // an array, empty if the id doesn't exist
}