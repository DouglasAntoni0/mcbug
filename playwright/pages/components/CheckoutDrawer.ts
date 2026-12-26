import { type Locator, type Page, type Response } from '@playwright/test';
import { copy } from '../../fixtures/test-data';
import { isOrdersEndpoint } from '../../support/supabase-api';

export class CheckoutDrawer {
  readonly page: Page;
  readonly dialog: Locator;
  readonly customerName: Locator;
  readonly confirmButton: Locator;
  readonly sendingToKitchen: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialog = page.getByRole('dialog', { name: copy.checkoutTitle });
    this.customerName = this.dialog.getByLabel(copy.customerName);
    this.confirmButton = this.dialog.getByRole('button', { name: copy.finish, exact: true });
    this.sendingToKitchen = page.getByRole('heading', { name: copy.sendingToKitchen });
  }

  async fillCustomerName(name: string): Promise<void> {
    await this.customerName.fill(name);
  }

  async confirm(): Promise<void> {
    await this.confirmButton.click();
  }

  /** Começa a escutar o POST de criação antes do clique em Finalizar. */
  waitForOrderCreated(): Promise<Response> {
    return this.page.waitForResponse(
      (response) => isOrdersEndpoint(response.url()) && response.request().method() === 'POST',
    );
  }
}
