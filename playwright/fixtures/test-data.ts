/** Dados dos cenários CT001 ("Para comer aqui") e CT002 ("Para levar"). Valores lidos de src/data/products.ts e dos casos de teste. */

export const customer = {
  name: 'João Silva',
} as const;

export const takeawayCustomer = {
  name: 'Maria Santos',
} as const;

export const storage = {
  orderType: 'mcbugs-order-type',
  cartItems: 'mcbugs-cart-items',
  currentOrder: 'mcbugs-current-order',
} as const;

export const orderType = {
  dineIn: 'dine-in',
  dineInLabel: 'Comer no local',
  takeaway: 'takeaway',
  takeawayLabel: 'Para levar',
} as const;

export const orderStatus = 'pending' as const;

export const payment = {
  method: 'pix',
  label: 'PIX',
  options: ['PIX', 'Cartão de Débito', 'Cartão de Crédito'],
  instruction: 'Dirija-se ao balcão para efetuar o pagamento com PIX',
} as const;

export const creditPayment = {
  method: 'credit',
  label: 'Cartão de Crédito',
  options: payment.options,
  instruction: 'Dirija-se ao balcão para efetuar o pagamento com Cartão de Crédito',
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

export const categoryProducts = {
  burgers: ['Big Mock', 'Duplo Deploy', 'McMerge', 'McNífico Flaky'],
  fries: ['Batatas Full Stack', 'Batatas Refatoradas', 'Batatas Minificadas'],
  drinks: ['Coca-Crash', 'Fanta Warning', 'Água Localhost'],
} as const;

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

export const batatasFullStack = {
  id: 'batatas-fullstack',
  name: 'Batatas Full Stack',
  unitPrice: 10.9,
  unitPriceLabel: 'R$ 10,90',
  descriptionPrefix: 'Uma porção gigante de batatas fritas crocantes',
  ingredients: ['Batatas selecionadas', 'Sal'],
  ingredientCount: 2,
  initialCartQuantity: 1,
  initialLineTotalLabel: 'R$ 10,90',
  updatedCartQuantity: 2,
  updatedLineTotalLabel: 'R$ 21,80',
} as const;

export const fantaWarning = {
  id: 'fanta-warning',
  name: 'Fanta Warning',
  unitPrice: 5.9,
  unitPriceLabel: 'R$ 5,90',
  descriptionPrefix: 'Refrigerante sabor laranja',
  ingredient: 'Refrigerante de laranja 500ml',
  ingredientCount: 1,
  increaseClicks: 2,
  quantity: 3,
  lineTotalLabel: 'R$ 17,70',
} as const;

export const takeawayCartSummary = {
  afterFries: {
    totalLabel: 'R$ 10,90',
    itemsLabel: '/ 1 item',
  },
  beforeCartAdjustment: {
    totalLabel: 'R$ 28,60',
    itemsLabel: '/ 4 itens',
  },
  afterCartAdjustment: {
    totalLabel: 'R$ 39,50',
    amount: 39.5,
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
  sendingToKitchen: 'Enviando à cozinha...',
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
  payment_method: null,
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

export const takeawayCreatedOrderPayload = {
  customer_name: takeawayCustomer.name,
  payment_method: null,
  order_type: orderType.takeaway,
  status: orderStatus,
  total: takeawayCartSummary.afterCartAdjustment.amount,
} as const;

export const creditPaymentUpdatePayload = {
  payment_method: creditPayment.method,
} as const;

export const takeawayPersistedOrder = {
  customer_name: takeawayCustomer.name,
  order_type: orderType.takeaway,
  payment_method: creditPayment.method,
  status: orderStatus,
  total: takeawayCartSummary.afterCartAdjustment.amount,
  items: [
    {
      productId: batatasFullStack.id,
      name: batatasFullStack.name,
      price: batatasFullStack.unitPrice,
      quantity: batatasFullStack.updatedCartQuantity,
    },
    {
      productId: fantaWarning.id,
      name: fantaWarning.name,
      price: fantaWarning.unitPrice,
      quantity: fantaWarning.quantity,
    },
  ],
} as const;

export function wantButtonName(priceLabel: string): string {
  return `${copy.want} ${priceLabel}`;
}

/** Payloads dos testes de API REST do Supabase (`/rest/v1/orders`). */
export const apiOrders = {
  dineInPix: {
    customer_name: 'Carlos API Dine-In',
    order_type: orderType.dineIn,
    payment_method: payment.method,
    status: orderStatus,
    total: 45.8,
    items: [
      {
        productId: bigMock.id,
        name: bigMock.name,
        price: bigMock.unitPrice,
        quantity: 1,
      },
      {
        productId: cocaCrash.id,
        name: cocaCrash.name,
        price: cocaCrash.unitPrice,
        quantity: 1,
      },
    ],
    paidStatus: 'paid',
  },
  takeawayDebit: {
    customer_name: 'Ana API Takeaway',
    order_type: orderType.takeaway,
    payment_method: null,
    status: orderStatus,
    total: 16.8,
    items: [
      {
        productId: batatasFullStack.id,
        name: batatasFullStack.name,
        price: batatasFullStack.unitPrice,
        quantity: 1,
      },
      {
        productId: fantaWarning.id,
        name: fantaWarning.name,
        price: fantaWarning.unitPrice,
        quantity: 1,
      },
    ],
    debitMethod: 'debit',
    completedStatus: 'completed',
  },
  cancellable: {
    customer_name: 'Bruno API Cancelado',
    order_type: orderType.dineIn,
    payment_method: creditPayment.method,
    status: orderStatus,
    total: bigMock.unitPrice,
    items: [
      {
        productId: bigMock.id,
        name: bigMock.name,
        price: bigMock.unitPrice,
        quantity: 1,
      },
    ],
    cancelledStatus: 'cancelled',
  },
  invalid: {
    invalidOrderType: 'delivery',
    invalidPaymentMethod: 'boleto',
    invalidStatus: 'invalid-status',
  },
} as const;
