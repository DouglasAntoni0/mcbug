import { type Locator, type Page } from '@playwright/test';
import { copy } from '../fixtures/test-data';
import { QuantityControl } from './components/QuantityControl';

export class CartPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly orderTotal: Locator;
  readonly finishOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: copy.myOrder });
    this.orderTotal = page.getByText(copy.orderTotal);
    this.finishOrderButton = page.getByRole('button', { name: copy.finishOrder });
  }

  item(productName: string): Locator {
    return this.page.getByRole('article', { name: productName, exact: true });
  }

  itemPrice(productName: string, priceLabel: string): Locator {
    return this.item(productName).getByText(priceLabel, { exact: true });
  }

  itemQuantity(productName: string): Locator {
    return new QuantityControl(this.item(productName)).value;
  }

  total(priceLabel: string): Locator {
    return this.page.getByText(priceLabel, { exact: true });
  }

  async openCheckout(): Promise<void> {
    await this.finishOrderButton.click();
  }
}
