import type { Response } from '@playwright/test';

/** Item do pedido conforme persistido na coluna `items` (JSON) da tabela `orders`. */
export interface OrderItemRecord {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

/** Registro da tabela `orders` no Supabase. */
export interface OrderRecord {
  id: number;
  customer_name: string;
  order_type: 'dine-in' | 'takeaway';
  payment_method: 'pix' | 'debit' | 'credit';
  status: string;
  total: number;
  items: OrderItemRecord[];
  created_at: string;
  updated_at: string;
}

function getSupabaseUrl(): string {
  const url = process.env.VITE_SUPABASE_URL;

  if (!url) {
    throw new Error('VITE_SUPABASE_URL deve estar definida (.env.local).');
  }

  return url;
}

/** Indica se a URL pertence à API REST da tabela `orders` do Supabase. */
export function isOrdersEndpoint(url: string): boolean {
  return url.startsWith(`${getSupabaseUrl()}/rest/v1/orders`);
}

/**
 * Extrai o id do pedido da resposta do POST em `orders`.
 * O supabase-js usa `.select().single()`, mas o PostgREST pode devolver objeto ou array.
 */
export async function createdOrderId(response: Response): Promise<number> {
  const body: OrderRecord | OrderRecord[] = await response.json();
  return (Array.isArray(body) ? body[0] : body).id;
}
