import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

export async function fetchProducts(search) {
  let url = `${SUPABASE_URL}/rest/v1/products?select=id,sku,name,category,price,stock&order=name`;
  if (search) url += `&name=ilike.*${encodeURIComponent(search)}*`;

  const res = await fetch(url, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } });
  if (!res.ok) throw new Error(`Could not load products (${res.status})`);
  return await res.json();
}