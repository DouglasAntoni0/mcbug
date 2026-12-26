import { type Locator, type Page } from '@playwright/test';
import { copy, orderDatePattern } from '../fixtures/test-data';
import { escapeRegExp, looseText } from '../support/regex';

export class PaymentConfirmPage {
  readonly page: Page;
  readonly payAtCounterHeading: Locator;
  readonly orderDetailsHeading: Locator;
  readonly orderDate: Locator;
  readonly itemsHeading: Locator;
  readonly waitToBeCalled: Locator;
  readonly newOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.payAtCounterHeading = page.getByRole('heading', { name: copy.payAtCounter });
    this.orderDetailsHeading = page.getByRole('heading', { name: copy.orderDetails });
    this.orderDate = page.getByText(orderDatePattern);
    this.itemsHeading = page.getByRole('heading', { name: copy.items });
    this.waitToBeCalled = page.getByText(copy.waitToBeCalled);
    this.newOrderButton = page.getByRole('button', { name: copy.newOrder });
  }

  orderNumber(id: number): Locator {
    return this.page.getByText(`#${id}`, { exact: true });
  }

  total(priceLabel: string): Locator {
    return this.page.getByText(priceLabel, { exact: true });
  }

  instruction(text: string): Locator {
    return this.page.getByText(text);
  }

  customer(name: string): Locator {
    return this.page.getByText(labeledValue(copy.customer, name));
  }

  orderType(label: string): Locator {
    return this.page.getByText(labeledValue(copy.type, label));
  }

  paymentMethod(label: string): Locator {
    return this.page.getByText(labeledValue(copy.paymentMethod, label));
  }

  /** Linha "Nx Produto  R$ total" da listagem de itens do pedido. */
  lineItem(quantity: number, name: string, priceLabel: string): Locator {
    return this.page.getByText(
      new RegExp(`^${quantity}x ${escapeRegExp(name)}\\s*${looseText(priceLabel)}$`),
    );
  }

  async startNewOrder(): Promise<void> {
    await this.newOrderButton.click();
  }
}

function labeledValue(label: string, value: string): RegExp {
  return new RegExp(`^${escapeRegExp(label)}\\s*${escapeRegExp(value)}$`);
}
