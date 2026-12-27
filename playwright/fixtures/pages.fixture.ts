/* eslint-disable react-hooks/rules-of-hooks -- `use` é o callback de fixture do Playwright, não um hook do React. */
import { test as base } from './orders.fixture';
import { CartPage } from '../pages/CartPage';
import { CheckoutDrawer } from '../pages/components/CheckoutDrawer';
import { HomePage } from '../pages/HomePage';
import { MenuPage } from '../pages/MenuPage';
import { PaymentConfirmPage } from '../pages/PaymentConfirmPage';
import { PaymentPage } from '../pages/PaymentPage';
import { ProductPage } from '../pages/ProductPage';

type Pages = {
  home: HomePage;
  menu: MenuPage;
  product: ProductPage;
  cart: CartPage;
  checkout: CheckoutDrawer;
  payment: PaymentPage;
  confirmation: PaymentConfirmPage;
};

export const test = base.extend<Pages>({
  home: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  menu: async ({ page }, use) => {
    await use(new MenuPage(page));
  },
  product: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cart: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkout: async ({ page }, use) => {
    await use(new CheckoutDrawer(page));
  },
  payment: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },
  confirmation: async ({ page }, use) => {
    await use(new PaymentConfirmPage(page));
  },
});

export { expect } from '@playwright/test';
