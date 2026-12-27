import { type Locator, type Page } from '@playwright/test';
import { copy } from '../../fixtures/test-data';

/** Controle de quantidade compartilhado pelo detalhe do produto e pelo item do carrinho. */
export class QuantityControl {
  readonly value: Locator;
  readonly increaseButton: Locator;
  readonly decreaseButton: Locator;

  /** `scope` restringe o controle à tela ou a um item específico (ex.: linha do carrinho). */
  constructor(scope: Page | Locator) {
    this.value = scope.getByRole('status', { name: copy.quantity });
    this.increaseButton = scope.getByRole('button', { name: copy.increaseQuantity, exact: true });
    this.decreaseButton = scope.getByRole('button', { name: copy.decreaseQuantity, exact: true });
  }

  async increase(times = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.increaseButton.click();
    }
  }
}
