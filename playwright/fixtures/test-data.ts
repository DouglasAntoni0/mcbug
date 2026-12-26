/** Dados do CT001 — jornada "Para comer aqui". Valores lidos de src/data/products.ts e do caso de teste. */

export const customer = {
  name: 'João Silva',
} as const;

export const storage = {
  orderType: 'mcbugs-order-type',
  cartItems: 'mcbugs-cart-items',
  currentOrder: 'mcbugs-current-order',
  emptyCart: '[]',
} as const;

export const orderType = {
  dineIn: 'dine-in',
  dineInLabel: 'Comer no local',
} as const;

export const orderStatus = 'pending' as const;

export const payment = {
  method: 'pix',
  label: 'PIX',
  options: ['PIX', 'Cartão de Débito', 'Cartão de Crédito'],
  instruction: 'Dirija-se ao balcão para efetuar o pagamento com PIX',
} as const;

export const menuCategories = {
  burgers: 'Lanches',
  fries: 'Fritas',
  drinks: 'Bebidas',
  desserts: 'Sobremesas',
} as const;

export const categories = [
  menuCategories.burgers,
  menuCategories.fries,
  menuCategories.drinks,
  menuCategories.desserts,
] as const;

export const initialQuantity = '1';

export const bigMock = {
  id: 'big-mock',
  name: 'Big Mock',
  unitPrice: 39.9,
  unitPriceLabel: 'R$ 39,90',
  descriptionPrefix: 'Quatro camadas de pão',
  ingredient: 'Pão com gergelim',
  ingredientCount: 6,
  quantity: 2,
  lineTotalLabel: 'R$ 79,80',
} as const;

export const cocaCrash = {
  id: 'coca-crash',
  name: 'Coca-Crash',
  unitPrice: 5.9,
  unitPriceLabel: 'R$ 5,90',
  quantity: 1,
  lineTotalLabel: 'R$ 5,90',
} as const;

export const cartSummary = {
  afterBigMock: {
    totalLabel: 'R$ 79,80',
    itemsLabel: '/ 2 itens',
  },
  afterDrinks: {
    totalLabel: 'R$ 85,70',
    itemsLabel: '/ 3 itens',
    amount: 85.7,
  },
} as const;

export const copy = {
  welcome: 'Seja bem-vindo!',
  dineIn: 'Para comer aqui',
  takeaway: 'Para levar',
  about: 'Sobre',
  ingredients: 'Ingredientes',
  want: 'Quero •',
  quantity: 'Quantidade',
  increaseQuantity: 'Aumentar quantidade',
  decreaseQuantity: 'Diminuir quantidade',
  ordersTotal: 'Total dos pedidos',
  viewOrder: 'Ver pedido',
  myOrder: 'Meu pedido',
  orderTotal: 'Total do pedido',
  finishOrder: 'Finalizar pedido',
  checkoutTitle: 'Finalizar Pedido',
  customerName: 'Seu nome',
  finish: 'Finalizar',
  sendingToKitchen: 'enviando a cozinha....',
  choosePayment: 'Escolha a forma de pagamento',
  payAtCounter: 'Pagamento no Balcão',
  orderDetails: 'Detalhes do pedido',
  customer: 'Cliente',
  type: 'Tipo',
  paymentMethod: 'Forma de pagamento',
  items: 'Itens',
  waitToBeCalled: 'Após o pagamento, aguarde ser chamado pelo número do seu pedido.',
  newOrder: 'Fazer Novo Pedido',
} as const;

export const routes = {
  home: '/',
  menu: '/menu',
  product: (id: string) => `/product/${id}`,
  cart: '/cart',
  payment: '/payment',
  paymentConfirm: (method: string) => `/payment/${method}/confirm`,
} as const;

/** Data exibida em pt-BR, com hora, como em src/utils/format.ts. */
export const orderDatePattern = /^Data\s*\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}$/;

export const createdOrderPayload = {
  customer_name: customer.name,
  order_type: orderType.dineIn,
  status: orderStatus,
  total: cartSummary.afterDrinks.amount,
} as const;

export const paymentUpdatePayload = {
  payment_method: payment.method,
} as const;

export const persistedOrder = {
  customer_name: customer.name,
  order_type: orderType.dineIn,
  payment_method: payment.method,
  status: orderStatus,
  total: cartSummary.afterDrinks.amount,
  items: [
    {
      productId: bigMock.id,
      name: bigMock.name,
      price: bigMock.unitPrice,
      quantity: bigMock.quantity,
    },
    {
      productId: cocaCrash.id,
      name: cocaCrash.name,
      price: cocaCrash.unitPrice,
      quantity: cocaCrash.quantity,
    },
  ],
} as const;

export function wantButtonName(priceLabel: string): string {
  return `${copy.want} ${priceLabel}`;
}
