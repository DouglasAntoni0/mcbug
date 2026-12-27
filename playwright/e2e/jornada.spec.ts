import { test, expect } from '../fixtures/pages.fixture';
import {
  batatasFullStack,
  bigMock,
  cartSummary,
  categories,
  categoryProducts,
  cocaCrash,
  createdOrderPayload,
  creditPayment,
  creditPaymentUpdatePayload,
  customer,
  fantaWarning,
  initialQuantity,
  menuCategories,
  orderType,
  payment,
  paymentUpdatePayload,
  persistedOrder,
  routes,
  takeawayCartSummary,
  takeawayCreatedOrderPayload,
  takeawayCustomer,
  takeawayPersistedOrder,
} from '../fixtures/test-data';
import { findOrderById } from '../support/database';

/**
 * CT001 - Jornada Completa: Pedido "Para Comer Aqui"
 * Fonte: docs/testcases/casos-de-testes-jornada.md
 */

test.describe('CT001 - Jornada Completa: Pedido "Para Comer Aqui"', () => {
  test('deve executar o fluxo completo de pedido "Para comer aqui"', async ({
    page,
    home,
    menu,
    product,
    cart,
    checkout,
    payment: paymentPage,
    confirmation,
    orders,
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
      const [response] = await Promise.all([checkout.waitForOrderCreated(), checkout.confirm()]);
      expect(response.status()).toBe(201);
      const order = await orders.track(response);
      expect(response.request().postDataJSON()).toMatchObject(createdOrderPayload);
      expect(order).toMatchObject(createdOrderPayload);
      await expect(findOrderById(order.id)).resolves.toMatchObject({ payment_method: null });
      return order.id;
    });

    await test.step('Ir para o pagamento com o carrinho vazio', async () => {
      await expect(page).toHaveURL(routes.payment);
      await expect.poll(() => paymentPage.storedCartItems()).toBeNull();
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
      expect(updatePaymentResponse.status()).toBe(200);
      expect(new URL(updatePaymentResponse.url()).searchParams.get('id')).toBe('eq.' + orderId);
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
      const order = await findOrderById(orderId);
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
      await expect.poll(() => home.storedCartItems()).toBeNull();
      await expect.poll(() => home.storedCurrentOrder()).toBeNull();
      await expect.poll(() => home.storedOrderType()).toBeNull();
    });

    await orders.remove(orderId);
  });
});

/**
 * CT002 - Jornada Completa: Pedido "Para Levar"
 * Fonte: docs/testcases/casos-de-testes-jornada.md
 */

test.describe('CT002 - Jornada Completa: Pedido "Para Levar"', () => {
  test('deve executar o fluxo completo de pedido "Para levar"', async ({
    page,
    home,
    menu,
    product,
    cart,
    checkout,
    payment: paymentPage,
    confirmation,
    orders,
  }) => {
    await test.step('Acessar a home', async () => {
      await home.goto();
      await expect(home.welcomeHeading).toBeVisible();
      await expect(home.dineInButton).toBeVisible();
      await expect(home.takeawayButton).toBeVisible();
    });

    await test.step('Escolher "Para levar"', async () => {
      await home.chooseTakeaway();
      await expect(page).toHaveURL(routes.menu);
      await expect.poll(() => menu.storedOrderType()).toBe(orderType.takeaway);
    });

    await test.step('Verificar a página do menu', async () => {
      for (const category of categories) {
        await expect(menu.category(category)).toBeVisible();
      }
      await expect(menu.productHeadings).toHaveText(categoryProducts.burgers);
    });

    await test.step('Filtrar pela aba "Fritas"', async () => {
      await menu.selectCategory(menuCategories.fries);
      await expect(menu.productHeadings).toHaveText(categoryProducts.fries);
    });

    await test.step('Abrir as Batatas Full Stack', async () => {
      await menu.openProduct(batatasFullStack.name);
      await expect(page).toHaveURL(routes.product(batatasFullStack.id));
    });

    await test.step('Verificar os detalhes das Batatas Full Stack e manter quantidade em 1', async () => {
      await expect(product.image(batatasFullStack.name)).toBeVisible();
      await expect(product.title(batatasFullStack.name)).toBeVisible();
      await expect(product.price(batatasFullStack.unitPriceLabel)).toBeVisible();
      await expect(product.aboutHeading).toBeVisible();
      await expect(product.description(batatasFullStack.descriptionPrefix)).toBeVisible();
      await expect(product.ingredientsHeading).toBeVisible();
      await expect(product.ingredients).toHaveCount(batatasFullStack.ingredientCount);
      for (const ingredient of batatasFullStack.ingredients) {
        await expect(product.ingredient(ingredient)).toBeVisible();
      }
      await expect(product.quantity).toHaveText(initialQuantity);
      await expect(product.decreaseButton).toBeDisabled();
      await expect(product.addButton(batatasFullStack.unitPriceLabel)).toBeVisible();
    });

    await test.step('Adicionar as Batatas Full Stack ao carrinho', async () => {
      await product.addToCart(batatasFullStack.unitPriceLabel);
      await expect(page).toHaveURL(routes.menu);
      await expect(menu.ordersTotal).toBeVisible();
      await expect(menu.total(takeawayCartSummary.afterFries.totalLabel)).toBeVisible();
      await expect(menu.itemCount(takeawayCartSummary.afterFries.itemsLabel)).toBeVisible();
    });

    await test.step('Filtrar pela aba "Bebidas"', async () => {
      await menu.selectCategory(menuCategories.drinks);
      await expect(menu.productHeadings).toHaveText(categoryProducts.drinks);
    });

    await test.step('Abrir a Fanta Warning', async () => {
      await menu.openProduct(fantaWarning.name);
      await expect(page).toHaveURL(routes.product(fantaWarning.id));
      await expect(product.image(fantaWarning.name)).toBeVisible();
      await expect(product.title(fantaWarning.name)).toBeVisible();
      await expect(product.price(fantaWarning.unitPriceLabel)).toBeVisible();
      await expect(product.aboutHeading).toBeVisible();
      await expect(product.description(fantaWarning.descriptionPrefix)).toBeVisible();
      await expect(product.ingredientsHeading).toBeVisible();
      await expect(product.ingredients).toHaveCount(fantaWarning.ingredientCount);
      await expect(product.ingredient(fantaWarning.ingredient)).toBeVisible();
      await expect(product.quantity).toHaveText(initialQuantity);
      await expect(product.addButton(fantaWarning.unitPriceLabel)).toBeVisible();
    });

    await test.step('Aumentar a quantidade da Fanta Warning para 3', async () => {
      await product.increaseQuantity(fantaWarning.increaseClicks);
      await expect(product.quantity).toHaveText(String(fantaWarning.quantity));
      await expect(product.decreaseButton).toBeEnabled();
      await expect(product.addButton(fantaWarning.lineTotalLabel)).toBeVisible();
    });

    await test.step('Adicionar a Fanta Warning ao carrinho', async () => {
      await product.addToCart(fantaWarning.lineTotalLabel);
      await expect(page).toHaveURL(routes.menu);
    });

    await test.step('Verificar a barra de carrinho com 4 itens', async () => {
      await expect(menu.ordersTotal).toBeVisible();
      await expect(menu.total(takeawayCartSummary.beforeCartAdjustment.totalLabel)).toBeVisible();
      await expect(
        menu.itemCount(takeawayCartSummary.beforeCartAdjustment.itemsLabel),
      ).toBeVisible();
      await expect(menu.viewOrderButton).toBeVisible();
    });

    await test.step('Ver o pedido', async () => {
      await menu.viewOrder();
      await expect(page).toHaveURL(routes.cart);
      await expect(cart.heading).toBeVisible();
    });

    await test.step('Verificar os itens no carrinho', async () => {
      await expect(
        cart.itemPrice(batatasFullStack.name, batatasFullStack.initialLineTotalLabel),
      ).toBeVisible();
      await expect(cart.itemQuantity(batatasFullStack.name)).toHaveText(
        String(batatasFullStack.initialCartQuantity),
      );
      await expect(cart.itemDecreaseButton(batatasFullStack.name)).toBeDisabled();
      await expect(cart.itemPrice(fantaWarning.name, fantaWarning.lineTotalLabel)).toBeVisible();
      await expect(cart.itemQuantity(fantaWarning.name)).toHaveText(String(fantaWarning.quantity));
      await expect(cart.itemDecreaseButton(fantaWarning.name)).toBeEnabled();
    });

    await test.step('Aumentar a quantidade das Batatas Full Stack no carrinho', async () => {
      await cart.increaseItemQuantity(batatasFullStack.name);
      await expect(cart.itemQuantity(batatasFullStack.name)).toHaveText(
        String(batatasFullStack.updatedCartQuantity),
      );
      await expect(cart.itemDecreaseButton(batatasFullStack.name)).toBeEnabled();
      await expect(
        cart.itemPrice(batatasFullStack.name, batatasFullStack.updatedLineTotalLabel),
      ).toBeVisible();
    });

    await test.step('Verificar o total do pedido atualizado', async () => {
      await expect(cart.orderTotal).toBeVisible();
      await expect(cart.total(takeawayCartSummary.afterCartAdjustment.totalLabel)).toBeVisible();
    });

    await test.step('Abrir o drawer de finalização', async () => {
      await cart.openCheckout();
      await expect(checkout.dialog).toBeVisible();
      await expect(checkout.customerName).toBeVisible();
    });

    await test.step('Inserir o nome da cliente', async () => {
      await checkout.fillCustomerName(takeawayCustomer.name);
      await expect(checkout.customerName).toHaveValue(takeawayCustomer.name);
    });

    const orderId = await test.step('Finalizar o pedido', async () => {
      const [response] = await Promise.all([checkout.waitForOrderCreated(), checkout.confirm()]);
      expect(response.status()).toBe(201);
      const order = await orders.track(response);
      expect(response.request().postDataJSON()).toMatchObject(takeawayCreatedOrderPayload);
      expect(order).toMatchObject(takeawayCreatedOrderPayload);
      await expect(findOrderById(order.id)).resolves.toMatchObject({ payment_method: null });
      return order.id;
    });

    await test.step('Ir para o pagamento com o carrinho vazio', async () => {
      await expect(page).toHaveURL(routes.payment);
      await expect.poll(() => paymentPage.storedCartItems()).toBeNull();
    });

    await test.step('Verificar a página de pagamento', async () => {
      await expect(paymentPage.orderNumber(orderId)).toBeVisible();
      await expect(
        paymentPage.total(takeawayCartSummary.afterCartAdjustment.totalLabel),
      ).toBeVisible();
      await expect(paymentPage.choosePaymentHeading).toBeVisible();
      for (const option of creditPayment.options) {
        await expect(paymentPage.method(option)).toBeVisible();
      }
    });

    await test.step('Selecionar Cartão de Crédito', async () => {
      const updatePaymentResponsePromise = paymentPage.waitForPaymentUpdate();
      await paymentPage.selectMethod(creditPayment.label);
      const updatePaymentResponse = await updatePaymentResponsePromise;
      expect(updatePaymentResponse.status()).toBe(200);
      expect(new URL(updatePaymentResponse.url()).searchParams.get('id')).toBe('eq.' + orderId);
      expect(updatePaymentResponse.request().postDataJSON()).toEqual(creditPaymentUpdatePayload);
      await expect(page).toHaveURL(routes.paymentConfirm(creditPayment.method));
    });

    await test.step('Verificar a página de confirmação', async () => {
      await expect(confirmation.orderNumber(orderId)).toBeVisible();
      await expect(
        confirmation.total(takeawayCartSummary.afterCartAdjustment.totalLabel),
      ).toBeVisible();
      await expect(confirmation.payAtCounterHeading).toBeVisible();
      await expect(confirmation.instruction(creditPayment.instruction)).toBeVisible();
      await expect(confirmation.orderDetailsHeading).toBeVisible();
      await expect(confirmation.customer(takeawayCustomer.name)).toBeVisible();
      await expect(confirmation.orderType(orderType.takeawayLabel)).toBeVisible();
      await expect(confirmation.paymentMethod(creditPayment.label)).toBeVisible();
      await expect(confirmation.orderDate).toBeVisible();
      await expect(confirmation.itemsHeading).toBeVisible();
      await expect(
        confirmation.lineItem(
          batatasFullStack.updatedCartQuantity,
          batatasFullStack.name,
          batatasFullStack.updatedLineTotalLabel,
        ),
      ).toBeVisible();
      await expect(
        confirmation.lineItem(
          fantaWarning.quantity,
          fantaWarning.name,
          fantaWarning.lineTotalLabel,
        ),
      ).toBeVisible();
    });

    await test.step('Verificar que não há mensagem de aguardar ser chamado', async () => {
      await expect(confirmation.waitToBeCalled).toBeHidden();
    });

    await test.step('Verificar o pedido no banco de dados', async () => {
      const order = await findOrderById(orderId);
      expect(order).toBeDefined();
      expect(order).toMatchObject({ id: orderId, ...takeawayPersistedOrder });
      expect(order?.created_at).toBeInstanceOf(Date);
      expect(order?.updated_at).toBeInstanceOf(Date);
      expect(order!.updated_at.getTime()).toBeGreaterThanOrEqual(order!.created_at.getTime());
    });

    await test.step('Fazer um novo pedido', async () => {
      await confirmation.startNewOrder();
      await expect(page).toHaveURL(routes.home);
      await expect(home.welcomeHeading).toBeVisible();
      await expect.poll(() => home.storedCartItems()).toBeNull();
      await expect.poll(() => home.storedCurrentOrder()).toBeNull();
      await expect.poll(() => home.storedOrderType()).toBeNull();
    });

    await orders.remove(orderId);
  });
});
