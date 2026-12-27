import { test, expect } from '../fixtures/pages.fixture';
import { bigMock, cocaCrash, creditPayment, customer, menuCategories, routes } from '../fixtures/test-data';
import { findOrderById } from '../support/database';
import { isOrdersEndpoint } from '../support/supabase-api';

test('CT026 — redireciona para o início ao acessar o pagamento sem pedido', async ({ page, home }) => {
  await page.goto(routes.payment);
  await expect(page).toHaveURL(routes.home);
  await expect(home.welcomeHeading).toBeVisible();
});

test('CT013 — a sacola aparece no segundo produto e abre o carrinho', async ({
  page, home, menu, product, cart,
}) => {
  await home.goto();
  await home.chooseDineIn();
  await menu.openProduct(bigMock.name);
  await expect(product.title(bigMock.name)).toBeVisible();
  await expect(product.bagButton).toBeHidden();
  await product.addToCart(bigMock.unitPriceLabel);
  await menu.selectCategory(menuCategories.drinks);
  await menu.openProduct(cocaCrash.name);
  await expect(product.bagButton).toBeInViewport();
  await expect(product.bagButton).toHaveText('1');
  await product.bagButton.click();
  await expect(page).toHaveURL(routes.cart);
  await expect(cart.item(bigMock.name)).toBeVisible();
});

test.describe('Recuperação de falhas no checkout', () => {
  test.beforeEach(async ({ home, menu, product, cart, checkout }) => {
    await home.goto();
    await home.chooseTakeaway();
    await menu.openProduct(bigMock.name);
    await product.addToCart(bigMock.unitPriceLabel);
    await menu.viewOrder();
    await cart.openCheckout();
    await checkout.fillCustomerName(customer.name);
  });

  test('CT039 — falha no POST preserva o nome e o carrinho', async ({
    page, checkout, home, cart,
  }) => {
    const before = await home.storedCartItems();
    expect(before).toContain(bigMock.id);
    const interrupted = page.waitForRequest((request) =>
      request.method() === 'POST' && isOrdersEndpoint(request.url()));
    await page.route((url) => isOrdersEndpoint(url.href), async (route) => {
      await checkout.sendingToKitchen.waitFor();
      await route.abort('internetdisconnected');
    });
    await Promise.all([interrupted, checkout.confirm()]);
    await expect(checkout.dialog.getByRole('alert')).toContainText('Não foi possível enviar o pedido');
    await expect(checkout.customerName).toHaveValue(customer.name);
    await expect(checkout.confirmButton).toBeEnabled();
    await expect(page).toHaveURL(routes.cart);
    expect(await home.storedCartItems()).toBe(before);
    expect(await home.storedCurrentOrder()).toBeNull();
    await page.reload();
    await expect(cart.item(bigMock.name)).toBeVisible();
  });

  test('CT040 — falha no PATCH mantém o pedido sem método e permite nova tentativa', async ({
    page, checkout, payment, orders,
  }) => {
    const [response] = await Promise.all([checkout.waitForOrderCreated(), checkout.confirm()]);
    expect(response.status()).toBe(201);
    const { id } = await orders.track(response);
    await expect(page).toHaveURL(routes.payment);
    await page.route((url) => isOrdersEndpoint(url.href), (route) =>
      route.request().method() === 'PATCH' ? route.abort('internetdisconnected') : route.continue());
    await payment.selectMethod(creditPayment.label);
    await expect(page.getByRole('alert')).toContainText('Não foi possível salvar');
    await expect(page).toHaveURL(routes.payment);
    await expect(payment.method(creditPayment.label)).toBeEnabled();
    await expect(findOrderById(id)).resolves.toMatchObject({ payment_method: null, status: 'pending' });

    await page.unrouteAll();
    await payment.selectMethod(creditPayment.label);
    await expect(page).toHaveURL(routes.paymentConfirm(creditPayment.method));
    await expect(findOrderById(id)).resolves.toMatchObject({ payment_method: creditPayment.method });
    await orders.remove(id);
  });
});
