import { type Locator, type Page } from '@playwright/test';
import { copy, routes } from '../fixtures/test-data';
import { readCartItems, readCurrentOrder, readOrderType } from '../support/app-storage';

export class HomePage {
  readonly page: Page;
  readonly welcomeHeading: Locator;
  readonly dineInButton: Locator;
  readonly takeawayButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeHeading = page.getByRole('heading', { name: copy.welcome });
    this.dineInButton = page.getByRole('button', { name: copy.dineIn, exact: true });
    this.takeawayButton = page.getByRole('button', { name: copy.takeaway, exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto(routes.home);
  }

  async chooseDineIn(): Promise<void> {
    await this.dineInButton.click();
  }

  async chooseTakeaway(): Promise<void> {
    await this.takeawayButton.click();
  }

  storedOrderType(): Promise<string | null> {
    return readOrderType(this.page);
  }

  storedCartItems(): Promise<string | null> {
    return readCartItems(this.page);
  }

  storedCurrentOrder(): Promise<string | null> {
    return readCurrentOrder(this.page);
  }
}
