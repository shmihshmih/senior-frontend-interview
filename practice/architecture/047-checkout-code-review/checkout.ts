export interface CartLine {
  sku: string;
  quantity: number;
}

export interface CheckoutRequest {
  items: CartLine[];
  timestamp: number;
}

export interface CheckoutResponse {
  orderId: string;
}

export class Checkout {
  lines: CartLine[] = [];
  busy = false;
  message = '';

  constructor(private readonly send: (request: CheckoutRequest) => Promise<CheckoutResponse>) {}

  addLine(item: CartLine): void {
    this.lines.push(item);
  }

  async placeOrder(): Promise<void> {
    this.busy = true;
    this.message = 'Оформляем заказ';
    try {
      const response = await this.send({ items: this.lines, timestamp: Date.now() });
      this.message = 'Готово: ' + response.orderId;
    } catch {
      this.message = 'Не удалось оформить заказ';
    } finally {
      this.lines = [];
      this.busy = false;
    }
  }
}
