import { test, expect, type Locator, type Page } from '@playwright/test';
import { fetchOrderById, isOrdersEndpoint, type OrderRecord } from '../support/supabase-api';

/**
 * CT001 - Jornada Completa: Pedido "Para Comer Aqui"
 * Fonte: docs/testcases/casos-de-testes-jornada.md
 *
 * Fluxo: Home -> Menu -> Big Mock (x2) -> Coca-Crash (x1) -> Carrinho -> Finalizar (João Silva)
 *        -> Pagamento (PIX) -> Confirmação -> Validação no banco -> Novo pedido
 */

const CUSTOMER_NAME = 'João Silva';

const STORAGE_KEYS = {
  orderType: 'mcbugs-order-type',
  cartItems: 'mcbugs-cart-items',
  currentOrder: 'mcbugs-current-order',
} as const;

/** Lê uma chave do localStorage da aplicação. */
async function readLocalStorage(page: Page, key: string): Promise<string | null> {
  return page.evaluate((storageKey: string) => window.localStorage.getItem(storageKey), key);
}

/**
 * Botões de quantidade (+ / -) não possuem nome acessível, label ou data-testid na aplicação.
 * Exceção documentada à hierarquia de localizadores: usamos o ícone Lucide do próprio botão.
 * Recomendação ao time de dev: adicionar aria-label="Aumentar quantidade" / "Diminuir quantidade".
 */
function increaseQuantityButton(scope: Page | Locator): Locator {
  return scope.locator('button:has(svg.lucide-plus)');
}

function decreaseQuantityButton(scope: Page | Locator): Locator {
  return scope.locator('button:has(svg.lucide-minus)');
}

/** Card de um item no carrinho, identificado pelo heading com o nome do produto. */
function cartItem(page: Page, productName: string, otherProductName: string): Locator {
  return page
    .locator('div')
    .filter({ has: page.getByRole('heading', { name: productName, level: 3 }) })
    .filter({ hasNot: page.getByRole('heading', { name: otherProductName, level: 3 }) });
}

test.describe('CT001 - Jornada Completa: Pedido "Para Comer Aqui"', () => {
  test('deve concluir um pedido dine-in com pagamento PIX', async ({ page, request }) => {
    // Pré-condição: cada teste roda em um contexto novo, com localStorage limpo.

    // Passo 1 - Acessar a URL raiz
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Seja bem-vindo!' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Para comer aqui' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Para levar' })).toBeVisible();

    // Passo 2 - Clicar em "Para comer aqui"
    await page.getByRole('button', { name: 'Para comer aqui' }).click();
    await expect(page).toHaveURL('/menu');
    await expect.poll(() => readLocalStorage(page, STORAGE_KEYS.orderType)).toBe('dine-in');

    // Passo 3 - Verificar a página do menu
    for (const category of ['Lanches', 'Fritas', 'Bebidas', 'Sobremesas']) {
      await expect(page.getByRole('button', { name: category })).toBeVisible();
    }
    await expect(page.getByRole('heading', { name: 'Big Mock', level: 3 })).toBeVisible();

    // Passo 4 - Clicar no produto Big Mock
    await page.getByRole('button', { name: 'Big Mock' }).click();
    await expect(page).toHaveURL('/product/big-mock');

    // Passo 5 - Verificar os detalhes do produto
    await expect(page.getByRole('img', { name: 'Big Mock' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Big Mock', level: 1 })).toBeVisible();
    await expect(page.getByText('R$ 39,90', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sobre' })).toBeVisible();
    await expect(page.getByText(/^Quatro camadas de pão/)).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Ingredientes' })).toBeVisible();
    await expect(page.getByRole('listitem')).toHaveCount(6);
    await expect(page.getByRole('listitem').filter({ hasText: 'Pão com gergelim' })).toBeVisible();
    await expect(page.getByText('1', { exact: true })).toBeVisible();
    await expect(decreaseQuantityButton(page)).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Quero • R$ 39,90' })).toBeVisible();

    // Passo 6 - Aumentar a quantidade para 2
    await increaseQuantityButton(page).click();
    await expect(page.getByText('2', { exact: true })).toBeVisible();
    await expect(decreaseQuantityButton(page)).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Quero • R$ 79,80' })).toBeVisible();

    // Passo 7 - Adicionar ao carrinho
    await page.getByRole('button', { name: 'Quero • R$ 79,80' }).click();
    await expect(page).toHaveURL('/menu');

    // Passo 8 - Verificar a barra de carrinho
    await expect(page.getByText('Total dos pedidos')).toBeVisible();
    await expect(page.getByText('R$ 79,80', { exact: true })).toBeVisible();
    await expect(page.getByText('/ 2 itens')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Ver pedido' })).toBeVisible();

    // Passo 9 - Clicar em Coca-Crash (categoria Bebidas)
    await page.getByRole('button', { name: 'Bebidas' }).click();
    await expect(page.getByRole('heading', { name: 'Coca-Crash', level: 3 })).toBeVisible();
    await page.getByRole('button', { name: 'Coca-Crash' }).click();
    await expect(page).toHaveURL('/product/coca-crash');
    await expect(page.getByRole('heading', { name: 'Coca-Crash', level: 1 })).toBeVisible();

    // Passo 10 - Adicionar Coca-Crash ao carrinho
    await page.getByRole('button', { name: 'Quero • R$ 5,90' }).click();
    await expect(page).toHaveURL('/menu');
    await expect(page.getByText('R$ 85,70', { exact: true })).toBeVisible();
    await expect(page.getByText('/ 3 itens')).toBeVisible();

    // Passo 11 - Ver pedido
    await page.getByRole('button', { name: 'Ver pedido' }).click();
    await expect(page).toHaveURL('/cart');
    await expect(page.getByRole('heading', { name: 'Meu pedido' })).toBeVisible();

    // Passo 12 - Verificar os itens no carrinho
    const bigMockItem = cartItem(page, 'Big Mock', 'Coca-Crash');
    await expect(bigMockItem.getByText('R$ 79,80', { exact: true })).toBeVisible();
    await expect(bigMockItem.getByText('2', { exact: true })).toBeVisible();

    const cocaCrashItem = cartItem(page, 'Coca-Crash', 'Big Mock');
    await expect(cocaCrashItem.getByText('R$ 5,90', { exact: true })).toBeVisible();
    await expect(cocaCrashItem.getByText('1', { exact: true })).toBeVisible();

    // Passo 13 - Verificar o total do pedido (2 x 39,90 + 1 x 5,90)
    await expect(page.getByText('Total do pedido')).toBeVisible();
    await expect(page.getByText('R$ 85,70', { exact: true })).toBeVisible();

    // Passo 14 - Finalizar pedido abre o drawer
    await page.getByRole('button', { name: 'Finalizar pedido' }).click();
    const checkoutDialog = page.getByRole('dialog', { name: 'Finalizar Pedido' });
    await expect(checkoutDialog).toBeVisible();
    await expect(checkoutDialog.getByLabel('Seu nome')).toBeVisible();

    // Passo 15 - Inserir o nome do cliente
    await checkoutDialog.getByLabel('Seu nome').fill(CUSTOMER_NAME);
    await expect(checkoutDialog.getByLabel('Seu nome')).toHaveValue(CUSTOMER_NAME);

    // Passo 16 - Finalizar: cria o pedido no banco e exibe "enviando a cozinha...."
    const createOrderResponsePromise = page.waitForResponse(
      (response) => isOrdersEndpoint(response.url()) && response.request().method() === 'POST',
    );
    await checkoutDialog.getByRole('button', { name: 'Finalizar', exact: true }).click();
    await expect(page.getByText('enviando a cozinha....')).toBeVisible();

    const createOrderResponse = await createOrderResponsePromise;
    expect(createOrderResponse.ok()).toBeTruthy();
    expect(createOrderResponse.request().postDataJSON()).toMatchObject({
      customer_name: CUSTOMER_NAME,
      order_type: 'dine-in',
      status: 'pending',
      total: 85.7,
    });
    const createdBody: OrderRecord | OrderRecord[] = await createOrderResponse.json();
    const orderId = (Array.isArray(createdBody) ? createdBody[0] : createdBody).id;

    // Passo 17 - Redirecionamento para /payment com carrinho vazio
    await expect(page).toHaveURL('/payment');
    await expect.poll(() => readLocalStorage(page, STORAGE_KEYS.cartItems)).toBe('[]');

    // Passo 18 - Verificar a página de pagamento
    await expect(page.getByText(`#${orderId}`, { exact: true })).toBeVisible();
    await expect(page.getByText('R$ 85,70', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Escolha a forma de pagamento' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'PIX' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cartão de Débito' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cartão de Crédito' })).toBeVisible();

    // Passo 19 - Selecionar PIX: atualiza payment_method e redireciona
    const updatePaymentResponsePromise = page.waitForResponse(
      (response) => isOrdersEndpoint(response.url()) && response.request().method() === 'PATCH',
    );
    await page.getByRole('button', { name: 'PIX' }).click();
    const updatePaymentResponse = await updatePaymentResponsePromise;
    expect(updatePaymentResponse.ok()).toBeTruthy();
    expect(updatePaymentResponse.request().postDataJSON()).toEqual({ payment_method: 'pix' });
    await expect(page).toHaveURL('/payment/pix/confirm');

    // Passo 20 - Verificar a página de confirmação
    await expect(page.getByText(`#${orderId}`, { exact: true })).toBeVisible();
    await expect(page.getByText('R$ 85,70', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pagamento no Balcão' })).toBeVisible();
    await expect(
      page.getByText('Dirija-se ao balcão para efetuar o pagamento com PIX'),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Detalhes do pedido' })).toBeVisible();
    await expect(page.getByText(new RegExp(`^Cliente\\s*${CUSTOMER_NAME}$`))).toBeVisible();
    await expect(page.getByText(/^Tipo\s*Comer no local$/)).toBeVisible();
    await expect(page.getByText(/^Forma de pagamento\s*PIX$/)).toBeVisible();
    await expect(page.getByText(/^Data\s*\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}$/)).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Itens' })).toBeVisible();
    await expect(page.getByText(/^2x Big Mock\s*R\$\s79,80$/)).toBeVisible();
    await expect(page.getByText(/^1x Coca-Crash\s*R\$\s5,90$/)).toBeVisible();
    await expect(
      page.getByText('Após o pagamento, aguarde ser chamado pelo número do seu pedido.'),
    ).toBeVisible();

    // Passo 21 - Verificar o pedido no banco de dados
    const orderResponse = await fetchOrderById(request, orderId);
    await expect(orderResponse).toBeOK();
    const orders: OrderRecord[] = await orderResponse.json();
    expect(orders).toHaveLength(1);
    expect(orders[0]).toMatchObject({
      id: orderId,
      customer_name: CUSTOMER_NAME,
      order_type: 'dine-in',
      payment_method: 'pix',
      status: 'pending',
      total: 85.7,
      items: [
        { productId: 'big-mock', name: 'Big Mock', price: 39.9, quantity: 2 },
        { productId: 'coca-crash', name: 'Coca-Crash', price: 5.9, quantity: 1 },
      ],
    });

    // Passo 22 - Fazer Novo Pedido limpa o estado e volta para a home
    await page.getByRole('button', { name: 'Fazer Novo Pedido' }).click();
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: 'Seja bem-vindo!' })).toBeVisible();
    await expect.poll(() => readLocalStorage(page, STORAGE_KEYS.cartItems)).toBe('[]');
    await expect.poll(() => readLocalStorage(page, STORAGE_KEYS.currentOrder)).toBeNull();
  });
});
