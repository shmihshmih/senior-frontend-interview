import { Component } from '@angular/core';

export interface OrdersConfig {
  apiBase: string;
  pageSize: number;
}

@Component({
  selector: 'app-config-indicator',
  standalone: true,
  template: '',
})
export class ConfigIndicatorComponent {}

@Component({
  selector: 'app-orders-demo',
  standalone: true,
  imports: [ConfigIndicatorComponent],
  template: `
    <section aria-label="Основной кабинет">
      <app-config-indicator />
      <app-config-indicator />
    </section>
    <section aria-label="Партнёрский кабинет">
      <app-config-indicator />
      <app-config-indicator />
    </section>
  `,
})
export class OrdersDemoComponent {}
