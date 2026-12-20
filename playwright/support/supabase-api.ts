import type { APIRequestContext, APIResponse } from '@playwright/test';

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

function getSupabaseConfig(): { url: string; key: string } {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

  if (!url || !key) {
    throw new Error(
      'VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY devem estar definidas (.env.local).',
    );
  }

  return { url, key };
}

/** Indica se a URL pertence à API REST da tabela `orders` do Supabase. */
export function isOrdersEndpoint(url: string): boolean {
  return url.startsWith(`${getSupabaseConfig().url}/rest/v1/orders`);
}

/** Busca um pedido pelo id diretamente na API REST do Supabase. */
export async function fetchOrderById(
  request: APIRequestContext,
  orderId: number,
): Promise<APIResponse> {
  const { url, key } = getSupabaseConfig();

  return request.get(`${url}/rest/v1/orders`, {
    params: { id: `eq.${orderId}`, select: '*' },
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
}
