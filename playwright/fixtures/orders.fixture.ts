import { test as base, expect, type APIResponse, type Response } from '@playwright/test';
import { setTimeout as delay } from 'node:timers/promises';
import { deleteOrderById, findOrderById, ORDER_CLEANUP_DELAY_MS } from '../support/database';
import { createdOrder, getOrderById, type OrderRecord } from '../support/supabase-api';

type Orders = {
  track: (response: Response | APIResponse) => Promise<OrderRecord>;
  remove: (id: number) => Promise<void>;
};

export const test = base.extend<{ orders: Orders }>({
  orders: async ({ request }, runTest) => {
    const pending = new Map<number, string>();

    async function track(response: Response | APIResponse) {
      const order = await createdOrder(response);
      pending.set(order.id, order.created_at);
      return order;
    }

    async function remove(id: number) {
      const createdAt = pending.get(id);
      if (!createdAt) throw new Error('Pedido não registrado neste teste.');
      expect(await deleteOrderById(id, createdAt)).toBe(1);
      pending.delete(id);
      await expect(findOrderById(id)).resolves.toBeUndefined();
      const response = await getOrderById(request, id);
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual([]);
    }

    await runTest({
      track,
      remove: (id) => base.step('Excluir o pedido de teste após 15 segundos', async () => {
        await delay(ORDER_CLEANUP_DELAY_MS);
        await remove(id);
      }),
    });

    // Também limpa pedidos se uma asserção falhar antes da etapa de exclusão.
    for (const id of pending.keys()) await remove(id);
  },
});

export { expect };
