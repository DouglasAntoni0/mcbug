import { type Locator, type Page } from '@playwright/test';
import { copy, wantButtonName } from '../fixtures/test-data';
import { escapeRegExp } from '../support/regex';
import { QuantityControl } from './components/QuantityControl';

export class ProductPage {
  readonly page: Page;
  readonly quantity: Locator;
  readonly bagButton: Locator;
  readonly decreaseButton: Locator;
  readonly aboutHeading: Locator;
  readonly ingredientsHeading: Locator;
  readonly ingredients: Locator;
  private readonly quantityControl: QuantityControl;

  constructor(page: Page) {
    this.page = page;
    this.quantityControl = new QuantityControl(page);
    this.quantity = this.quantityControl.value;
    this.bagButton = page.getByRole('button', { name: 'Abrir sacola' });
    this.decreaseButton = this.quantityControl.decreaseButton;
    this.aboutHeading = page.getByRole('heading', { name: copy.about });
    this.ingredientsHeading = page.getByRole('heading', { name: copy.ingredients });
    this.ingredients = page.getByRole('listitem');
  }

  image(name: string): Locator {
    return this.page.getByRole('img', { name, exact: true });
  }

  title(name: string): Locator {
    return this.page.getByRole('heading', { name, level: 1, exact: true });
  }

  price(priceLabel: string): Locator {
    return this.page.getByText(priceLabel, { exact: true });
  }

  description(prefix: string): Locator {
    return this.page.getByText(new RegExp(`^${escapeRegExp(prefix)}`));
  }

  ingredient(name: string): Locator {
    return this.ingredients.filter({ hasText: name });
  }

  addButton(priceLabel: string): Locator {
    return this.page.getByRole('button', { name: wantButtonName(priceLabel) });
  }

  async increaseQuantity(times = 1): Promise<void> {
    await this.quantityControl.increase(times);
  }

  async addToCart(priceLabel: string): Promise<void> {
    await this.addButton(priceLabel).click();
  }
}
