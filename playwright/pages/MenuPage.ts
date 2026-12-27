import { type Locator, type Page } from '@playwright/test';
import { copy } from '../fixtures/test-data';
import { readOrderType } from '../support/app-storage';

export class MenuPage {
  readonly page: Page;
  readonly productHeadings: Locator;
  readonly ordersTotal: Locator;
  readonly viewOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productHeadings = page.getByRole('heading', { level: 3 });
    this.ordersTotal = page.getByText(copy.ordersTotal);
    this.viewOrderButton = page.getByRole('button', { name: copy.viewOrder });
  }

  category(name: string): Locator {
    return this.page.getByRole('button', { name });
  }

  productHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, level: 3, exact: true });
  }

  productCard(name: string): Locator {
    return this.page.getByRole('button').filter({
      has: this.page.getByRole('heading', { name, level: 3, exact: true }),
    });
  }

  total(priceLabel: string): Locator {
    return this.page.getByText(priceLabel, { exact: true });
  }

  itemCount(label: string): Locator {
    return this.page.getByText(label);
  }

  async selectCategory(name: string): Promise<void> {
    await this.category(name).click();
  }

  async openProduct(name: string): Promise<void> {
    await this.productCard(name).click();
  }

  async viewOrder(): Promise<void> {
    await this.viewOrderButton.click();
  }

  storedOrderType(): Promise<string | null> {
    return readOrderType(this.page);
  }
}
