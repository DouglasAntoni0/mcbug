import type { APIRequestContext, APIResponse, Response } from '@playwright/test';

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
  payment_method: 'pix' | 'debit' | 'credit' | null;
  status: string;
  total: number;
  items: OrderItemRecord[];
  created_at: string;
  updated_at: string;
}

/** Payload de criação de pedido na API REST do Supabase (`POST /rest/v1/orders`). */
export interface CreateOrderInput {
  customer_name: string;
  order_type: string;
  payment_method?: string | null;
  status?: string;
  total: number;
  items: readonly OrderItemRecord[];
}

/** Payload de atualização parcial de pedido na API REST do Supabase (`PATCH /rest/v1/orders`). */
export interface UpdateOrderInput {
  customer_name?: string;
  order_type?: string;
  payment_method?: string | null;
  status?: string;
  total?: number;
  items?: readonly OrderItemRecord[];
}

function getSupabaseUrl(): string {
  const url = process.env.VITE_SUPABASE_URL;

  if (!url) {
    throw new Error('VITE_SUPABASE_URL deve estar definida (.env.local).');
  }

  return url.replace(/\/+$/, '');
}

export function getSupabasePublishableKey(): string {
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

  if (!key) {
    throw new Error('VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY deve estar definida (.env.local).');
  }

  return key;
}

/** Monta a URL completa da API REST da tabela `orders`. */
export function ordersEndpoint(query = ''): string {
  return `${getSupabaseUrl()}/rest/v1/orders${query}`;
}

/** Headers padrão para chamadas REST ao PostgREST do Supabase usando a chave publicável. */
export function supabaseHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const key = getSupabasePublishableKey();
  return {
    apikey: key,
    ...(key.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
    'Content-Type': 'application/json',
    ...extra,
  };
}

/** Indica se a URL pertence à API REST da tabela `orders` do Supabase. */
export function isOrdersEndpoint(url: string): boolean {
  const target = new URL(url);
  return target.origin + target.pathname === ordersEndpoint();
}

/**
 * Extrai o id do pedido da resposta do POST em `orders`.
 * O supabase-js usa `.select().single()`, mas o PostgREST pode devolver objeto ou array.
 */
export async function createdOrder(response: Response | APIResponse): Promise<OrderRecord> {
  const body: OrderRecord | OrderRecord[] = await response.json();
  const order = Array.isArray(body) ? body[0] : body;
  if (!Number.isSafeInteger(order?.id) || order.id <= 0 || !order.created_at) {
    throw new Error('O POST não retornou um pedido com ID e data de criação válidos.');
  }
  return order;
}

export function postOrder(
  request: APIRequestContext,
  payload: CreateOrderInput,
): Promise<APIResponse> {
  return request.post(ordersEndpoint(), {
    headers: supabaseHeaders({ Prefer: 'return=representation' }),
    data: payload,
  });
}

export function getOrderById(request: APIRequestContext, orderId: number): Promise<APIResponse> {
  return request.get(ordersEndpoint(`?id=eq.${orderId}&select=*`), {
    headers: supabaseHeaders(),
  });
}

export function patchOrderById(
  request: APIRequestContext,
  orderId: number,
  payload: UpdateOrderInput,
): Promise<APIResponse> {
  return request.patch(ordersEndpoint(`?id=eq.${orderId}`), {
    headers: supabaseHeaders({ Prefer: 'return=representation' }),
    data: payload,
  });
}

export function deleteOrderViaRest(
  request: APIRequestContext,
  orderId: number,
): Promise<APIResponse> {
  return request.delete(ordersEndpoint(`?id=eq.${orderId}`), {
    headers: supabaseHeaders({ Prefer: 'return=representation' }),
  });
}
