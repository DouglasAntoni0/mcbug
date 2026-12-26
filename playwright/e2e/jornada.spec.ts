import { test, expect } from '../fixtures/pages.fixture';
import {
  bigMock,
  cartSummary,
  categories,
  cocaCrash,
  menuCategories,
  createdOrderPayload,
  customer,
  initialQuantity,
  orderType,
  payment,
  paymentUpdatePayload,
  persistedOrder,
  routes,
  storage,
} from '../fixtures/test-data';
import { findOrderById } from '../support/database';
import { createdOrderId } from '../support/supabase-api';

/**
 * CT001 - Jornada Completa: Pedido "Para Comer Aqui"
 * Fonte: docs/testcases/casos-de-testes-jornada.md
 */

test.describe('CT001 - Jornada Completa: Pedido "Para Comer Aqui"', () => {
  test('deve executar o fluxo completo de pedido "Para comer aqui"', async ({
    page,
    db,
    home,
    menu,
    product,
    cart,
    checkout,
    payment: paymentPage,
    confirmation,
  }) => {
    await test.step('Acessar a home', async () => {
      await home.goto();
      await expect(home.welcomeHeading).toBeVisible();
      await expect(home.dineInButton).toBeVisible();
      await expect(home.takeawayButton).toBeVisible();
    });

    await test.step('Escolher "Para comer aqui"', async () => {
      await home.chooseDineIn();
      await expect(page).toHaveURL(routes.menu);
      await expect.poll(() => menu.storedOrderType()).toBe(orderType.dineIn);
    });

    await test.step('Verificar a página do menu', async () => {
      for (const category of categories) {
        await expect(menu.category(category)).toBeVisible();
      }
      await expect(menu.productHeading(bigMock.name)).toBeVisible();
    });

    await test.step('Abrir o Big Mock', async () => {
      await menu.openProduct(bigMock.name);
      await expect(page).toHaveURL(routes.product(bigMock.id));
    });

    await test.step('Verificar os detalhes do Big Mock', async () => {
      await expect(product.image(bigMock.name)).toBeVisible();
      await expect(product.title(bigMock.name)).toBeVisible();
      await expect(product.price(bigMock.unitPriceLabel)).toBeVisible();
      await expect(product.aboutHeading).toBeVisible();
      await expect(product.description(bigMock.descriptionPrefix)).toBeVisible();
      await expect(product.ingredientsHeading).toBeVisible();
      await expect(product.ingredients).toHaveCount(bigMock.ingredientCount);
      await expect(product.ingredient(bigMock.ingredient)).toBeVisible();
      await expect(product.quantity).toHaveText(initialQuantity);
      await expect(product.decreaseButton).toBeDisabled();
      await expect(product.addButton(bigMock.unitPriceLabel)).toBeVisible();
    });

    await test.step('Aumentar a quantidade para 2', async () => {
      await product.increaseQuantity();
      await expect(product.quantity).toHaveText(String(bigMock.quantity));
      await expect(product.decreaseButton).toBeEnabled();
      await expect(product.addButton(bigMock.lineTotalLabel)).toBeVisible();
    });

    await test.step('Adicionar o Big Mock ao carrinho', async () => {
      await product.addToCart(bigMock.lineTotalLabel);
      await expect(page).toHaveURL(routes.menu);
    });

    await test.step('Verificar a barra de carrinho', async () => {
      await expect(menu.ordersTotal).toBeVisible();
      await expect(menu.total(cartSummary.afterBigMock.totalLabel)).toBeVisible();
      await expect(menu.itemCount(cartSummary.afterBigMock.itemsLabel)).toBeVisible();
      await expect(menu.viewOrderButton).toBeVisible();
    });

    await test.step('Abrir a Coca-Crash', async () => {
      await menu.selectCategory(menuCategories.drinks);
      await expect(menu.productHeading(cocaCrash.name)).toBeVisible();
      await menu.openProduct(cocaCrash.name);
      await expect(page).toHaveURL(routes.product(cocaCrash.id));
      await expect(product.title(cocaCrash.name)).toBeVisible();
    });

    await test.step('Adicionar a Coca-Crash ao carrinho', async () => {
      await product.addToCart(cocaCrash.unitPriceLabel);
      await expect(page).toHaveURL(routes.menu);
      await expect(menu.total(cartSummary.afterDrinks.totalLabel)).toBeVisible();
      await expect(menu.itemCount(cartSummary.afterDrinks.itemsLabel)).toBeVisible();
    });

    await test.step('Ver o pedido', async () => {
      await menu.viewOrder();
      await expect(page).toHaveURL(routes.cart);
      await expect(cart.heading).toBeVisible();
    });

    await test.step('Verificar os itens no carrinho', async () => {
      await expect(cart.itemPrice(bigMock.name, bigMock.lineTotalLabel)).toBeVisible();
      await expect(cart.itemQuantity(bigMock.name)).toHaveText(String(bigMock.quantity));
      await expect(cart.itemPrice(cocaCrash.name, cocaCrash.lineTotalLabel)).toBeVisible();
      await expect(cart.itemQuantity(cocaCrash.name)).toHaveText(String(cocaCrash.quantity));
    });

    await test.step('Verificar o total do pedido', async () => {
      await expect(cart.orderTotal).toBeVisible();
      await expect(cart.total(cartSummary.afterDrinks.totalLabel)).toBeVisible();
    });

    await test.step('Abrir o drawer de finalização', async () => {
      await cart.openCheckout();
      await expect(checkout.dialog).toBeVisible();
      await expect(checkout.customerName).toBeVisible();
    });

    await test.step('Inserir o nome do cliente', async () => {
      await checkout.fillCustomerName(customer.name);
      await expect(checkout.customerName).toHaveValue(customer.name);
    });

    const orderId = await test.step('Finalizar o pedido', async () => {
      const createOrderResponsePromise = checkout.waitForOrderCreated();
      await checkout.confirm();
      await expect(checkout.sendingToKitchen).toBeVisible();

      const createOrderResponse = await createOrderResponsePromise;
      expect(createOrderResponse.ok()).toBeTruthy();
      expect(createOrderResponse.request().postDataJSON()).toMatchObject(createdOrderPayload);
      return createdOrderId(createOrderResponse);
    });

    await test.step('Ir para o pagamento com o carrinho vazio', async () => {
      await expect(page).toHaveURL(routes.payment);
      await expect.poll(() => paymentPage.storedCartItems()).toBe(storage.emptyCart);
    });

    await test.step('Verificar a página de pagamento', async () => {
      await expect(paymentPage.orderNumber(orderId)).toBeVisible();
      await expect(paymentPage.total(cartSummary.afterDrinks.totalLabel)).toBeVisible();
      await expect(paymentPage.choosePaymentHeading).toBeVisible();
      for (const option of payment.options) {
        await expect(paymentPage.method(option)).toBeVisible();
      }
    });

    await test.step('Selecionar PIX', async () => {
      const updatePaymentResponsePromise = paymentPage.waitForPaymentUpdate();
      await paymentPage.selectMethod(payment.label);
      const updatePaymentResponse = await updatePaymentResponsePromise;
      expect(updatePaymentResponse.ok()).toBeTruthy();
      expect(updatePaymentResponse.request().postDataJSON()).toEqual(paymentUpdatePayload);
      await expect(page).toHaveURL(routes.paymentConfirm(payment.method));
    });

    await test.step('Verificar a página de confirmação', async () => {
      await expect(confirmation.orderNumber(orderId)).toBeVisible();
      await expect(confirmation.total(cartSummary.afterDrinks.totalLabel)).toBeVisible();
      await expect(confirmation.payAtCounterHeading).toBeVisible();
      await expect(confirmation.instruction(payment.instruction)).toBeVisible();
      await expect(confirmation.orderDetailsHeading).toBeVisible();
      await expect(confirmation.customer(customer.name)).toBeVisible();
      await expect(confirmation.orderType(orderType.dineInLabel)).toBeVisible();
      await expect(confirmation.paymentMethod(payment.label)).toBeVisible();
      await expect(confirmation.orderDate).toBeVisible();
      await expect(confirmation.itemsHeading).toBeVisible();
      await expect(
        confirmation.lineItem(bigMock.quantity, bigMock.name, bigMock.lineTotalLabel),
      ).toBeVisible();
      await expect(
        confirmation.lineItem(cocaCrash.quantity, cocaCrash.name, cocaCrash.lineTotalLabel),
      ).toBeVisible();
      await expect(confirmation.waitToBeCalled).toBeVisible();
    });

    await test.step('Verificar o pedido no banco de dados', async () => {
      const order = await findOrderById(db, orderId);
      expect(order).toBeDefined();
      expect(order).toMatchObject({ id: orderId, ...persistedOrder });
      expect(order?.created_at).toBeInstanceOf(Date);
      expect(order?.updated_at).toBeInstanceOf(Date);
      expect(order!.updated_at.getTime()).toBeGreaterThanOrEqual(order!.created_at.getTime());
    });

    await test.step('Fazer um novo pedido', async () => {
      await confirmation.startNewOrder();
      await expect(page).toHaveURL(routes.home);
      await expect(home.welcomeHeading).toBeVisible();
      await expect.poll(() => home.storedCartItems()).toBe(storage.emptyCart);
      await expect.poll(() => home.storedCurrentOrder()).toBeNull();
    });
  });
});
