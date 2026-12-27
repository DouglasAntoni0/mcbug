import { test, expect } from '../fixtures/orders.fixture';
import { apiOrders } from '../fixtures/test-data';
import { findOrderById } from '../support/database';
import {
  deleteOrderViaRest,
  getOrderById,
  type OrderRecord,
  patchOrderById,
  postOrder,
} from '../support/supabase-api';

test.describe('API Orders (/rest/v1/orders)', () => {
  test('CT-API-001 — deve criar pedido dine-in (POST), consultar (GET), confirmar pagamento PIX (PATCH)', async ({
    request,
    orders,
  }) => {
    const payload = {
      customer_name: apiOrders.dineInPix.customer_name,
      order_type: apiOrders.dineInPix.order_type,
      payment_method: apiOrders.dineInPix.payment_method,
      status: apiOrders.dineInPix.status,
      total: apiOrders.dineInPix.total,
      items: apiOrders.dineInPix.items,
    };

    const orderId = await test.step('Criar pedido dine-in via POST', async () => {
      const response = await postOrder(request, payload);
      expect(response.status()).toBe(201);

      const { id } = await orders.track(response);
      expect(id).toBeGreaterThan(0);
      return id;
    });

    await test.step('Consultar pedido criado via GET', async () => {
      const response = await getOrderById(request, orderId);
      expect(response.status()).toBe(200);

      const body: OrderRecord[] = await response.json();
      expect(body).toHaveLength(1);
      expect(body[0]).toMatchObject({
        id: orderId,
        ...payload,
      });
    });

    await test.step('Confirmar pagamento PIX via PATCH e validar no banco', async () => {
      const response = await patchOrderById(request, orderId, {
        status: apiOrders.dineInPix.paidStatus,
      });
      expect(response.status()).toBe(200);

      const body: OrderRecord[] = await response.json();
      expect(body).toHaveLength(1);
      expect(body[0].status).toBe(apiOrders.dineInPix.paidStatus);
      expect(new Date(body[0].updated_at).getTime()).toBeGreaterThanOrEqual(
        new Date(body[0].created_at).getTime(),
      );

      const persisted = await findOrderById(orderId);
      expect(persisted).toMatchObject({
        id: orderId,
        customer_name: payload.customer_name,
        order_type: payload.order_type,
        payment_method: payload.payment_method,
        status: apiOrders.dineInPix.paidStatus,
        total: payload.total,
        items: payload.items,
      });
    });

    await orders.remove(orderId);
  });

  test('CT-API-002 — deve criar pedido takeaway sem método inicial, atualizar para débito, concluir pedido e bloquear DELETE público por RLS', async ({
    request,
    orders,
  }) => {
    const payload = {
      customer_name: apiOrders.takeawayDebit.customer_name,
      order_type: apiOrders.takeawayDebit.order_type,
      payment_method: apiOrders.takeawayDebit.payment_method,
      status: apiOrders.takeawayDebit.status,
      total: apiOrders.takeawayDebit.total,
      items: apiOrders.takeawayDebit.items,
    };

    const orderId = await test.step('Criar pedido takeaway com payment_method null via POST', async () => {
      const response = await postOrder(request, payload);
      expect(response.status()).toBe(201);

      const order = await orders.track(response);
      expect(order).toMatchObject(payload);
      return order.id;
    });

    await test.step('Atualizar método para débito e concluir pedido via PATCH', async () => {
      const response = await patchOrderById(request, orderId, {
        payment_method: apiOrders.takeawayDebit.debitMethod,
        status: apiOrders.takeawayDebit.completedStatus,
      });
      expect(response.status()).toBe(200);

      const body: OrderRecord[] = await response.json();
      expect(body).toHaveLength(1);
      expect(body[0]).toMatchObject({
        id: orderId,
        payment_method: apiOrders.takeawayDebit.debitMethod,
        status: apiOrders.takeawayDebit.completedStatus,
      });

      const persisted = await findOrderById(orderId);
      expect(persisted).toMatchObject({
        id: orderId,
        order_type: payload.order_type,
        payment_method: apiOrders.takeawayDebit.debitMethod,
        status: apiOrders.takeawayDebit.completedStatus,
        total: payload.total,
      });
    });

    await test.step('Confirmar que DELETE público pela API REST é bloqueado pelo RLS', async () => {
      const deleteResponse = await deleteOrderViaRest(request, orderId);
      expect(deleteResponse.status()).toBe(200);
      expect(await deleteResponse.json()).toEqual([]);
      await expect(findOrderById(orderId)).resolves.toBeDefined();
    });

    await orders.remove(orderId);
  });

  test('CT-API-003 — deve cancelar pedido pendente via PATCH (status cancelled)', async ({
    request,
    orders,
  }) => {
    const payload = {
      customer_name: apiOrders.cancellable.customer_name,
      order_type: apiOrders.cancellable.order_type,
      payment_method: apiOrders.cancellable.payment_method,
      status: apiOrders.cancellable.status,
      total: apiOrders.cancellable.total,
      items: apiOrders.cancellable.items,
    };

    const orderId = await test.step('Criar pedido pendente via POST', async () => {
      const response = await postOrder(request, payload);
      expect(response.status()).toBe(201);

      const { id } = await orders.track(response);
      return id;
    });

    await test.step('Cancelar pedido via PATCH e validar no banco', async () => {
      const response = await patchOrderById(request, orderId, {
        status: apiOrders.cancellable.cancelledStatus,
      });
      expect(response.status()).toBe(200);

      const body: OrderRecord[] = await response.json();
      expect(body).toHaveLength(1);
      expect(body[0].status).toBe(apiOrders.cancellable.cancelledStatus);

      const persisted = await findOrderById(orderId);
      expect(persisted).toMatchObject({
        id: orderId,
        status: apiOrders.cancellable.cancelledStatus,
      });
    });

    await orders.remove(orderId);
  });

  test('CT-API-004 — deve rejeitar criação com order_type, payment_method ou status inválidos', async ({
    request,
    orders,
  }) => {
    const basePayload = {
      customer_name: apiOrders.dineInPix.customer_name,
      order_type: apiOrders.dineInPix.order_type,
      payment_method: apiOrders.dineInPix.payment_method,
      status: apiOrders.dineInPix.status,
      total: apiOrders.dineInPix.total,
      items: apiOrders.dineInPix.items,
    };

    const invalidFields = {
      order_type: apiOrders.invalid.invalidOrderType,
      payment_method: apiOrders.invalid.invalidPaymentMethod,
      status: apiOrders.invalid.invalidStatus,
    };

    for (const [field, value] of Object.entries(invalidFields)) {
      await test.step('Rejeitar valor inválido de ' + field, async () => {
        const response = await postOrder(request, { ...basePayload, [field]: value });
        if (response.ok()) await orders.track(response);
        expect(response.status()).toBe(400);
        const error = await response.json();
        expect(error.code).toBe('23514');
        expect(error.message).toContain('orders_' + field + '_check');
      });
    }
  });
});
