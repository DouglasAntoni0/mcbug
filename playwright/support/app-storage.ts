import type { Page } from '@playwright/test';
import { storage } from '../fixtures/test-data';

function readStorage(page: Page, key: string): Promise<string | null> {
  return page.evaluate((storageKey: string) => window.localStorage.getItem(storageKey), key);
}

export function readOrderType(page: Page): Promise<string | null> {
  return readStorage(page, storage.orderType);
}

export function readCartItems(page: Page): Promise<string | null> {
  return readStorage(page, storage.cartItems);
}

export function readCurrentOrder(page: Page): Promise<string | null> {
  return readStorage(page, storage.currentOrder);
}
