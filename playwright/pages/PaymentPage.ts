import { type Locator, type Page, type Response } from '@playwright/test';
import { copy } from '../fixtures/test-data';
import { readCartItems } from '../support/app-storage';
import { isOrdersEndpoint } from '../support/supabase-api';

export class PaymentPage {
  readonly page: Page;
  readonly choosePaymentHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.choosePaymentHeading = page.getByRole('heading', { name: copy.choosePayment });
  }

  orderNumber(id: number): Locator {
    return this.page.getByText(`#${id}`, { exact: true });
  }

  total(priceLabel: string): Locator {
    return this.page.getByText(priceLabel, { exact: true });
  }

  method(name: string): Locator {
    return this.page.getByRole('button', { name });
  }

  async selectMethod(name: string): Promise<void> {
    await this.method(name).click();
  }

  /** Começa a escutar o PATCH do método de pagamento antes do clique. */
  waitForPaymentUpdate(): Promise<Response> {
    return this.page.waitForResponse(
      (response) => isOrdersEndpoint(response.url()) && response.request().method() === 'PATCH',
    );
  }

  storedCartItems(): Promise<string | null> {
    return readCartItems(this.page);
  }
}
