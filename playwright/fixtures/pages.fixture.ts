/* eslint-disable react-hooks/rules-of-hooks, no-empty-pattern -- callbacks de fixture do Playwright usam ({}, use). */
import { test as base } from '@playwright/test';
import { type Kysely } from 'kysely';
import { CartPage } from '../pages/CartPage';
import { CheckoutDrawer } from '../pages/components/CheckoutDrawer';
import { HomePage } from '../pages/HomePage';
import { MenuPage } from '../pages/MenuPage';
import { PaymentConfirmPage } from '../pages/PaymentConfirmPage';
import { PaymentPage } from '../pages/PaymentPage';
import { ProductPage } from '../pages/ProductPage';
import { createDb, type Database } from '../support/database';

type Pages = {
  home: HomePage;
  menu: MenuPage;
  product: ProductPage;
  cart: CartPage;
  checkout: CheckoutDrawer;
  payment: PaymentPage;
  confirmation: PaymentConfirmPage;
  db: Kysely<Database>;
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
  db: async ({}, use) => {
    const db = createDb();
    try {
      await use(db);
    } finally {
      await db.destroy();
    }
  },
});

export { expect } from '@playwright/test';
