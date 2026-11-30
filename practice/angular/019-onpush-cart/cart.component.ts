import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

interface CartRow {
  id: string;
  title: string;
  priceCents: number;
  quantity: number;
}

@Component({
  selector: 'app-cart-line',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<span>{{ row().title }} × {{ row().quantity }}</span>',
})
export class CartLineComponent {
  readonly row = input.required<CartRow>();
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CartLineComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" (click)="reverse()">Обратный порядок</button>
    <ul>
      @for (row of rows(); track $index) {
        <li [attr.data-id]="row.id">
          <app-cart-line [row]="row" />
          <button type="button" (click)="increment(row.id)">Добавить</button>
          <button type="button" (click)="remove(row.id)">Удалить</button>
        </li>
      }
    </ul>
    <p>Итого: {{ total() }}</p>
  `,
})
export class CartComponent {
  readonly rows = signal<CartRow[]>([
    { id: 'a', title: 'Кружка', priceCents: 120, quantity: 1 },
    { id: 'b', title: 'Тарелка', priceCents: 100, quantity: 2 },
  ]);

  readonly total = computed(() =>
    this.rows().reduce((sum, row) => sum + row.priceCents * row.quantity, 0),
  );

  increment(id: string): void {
    const row = this.rows().find(item => item.id === id);
    if (row) row.quantity += 1;
  }

  remove(id: string): void {
    const index = this.rows().findIndex(item => item.id === id);
    if (index !== -1) this.rows().splice(index, 1);
  }

  reverse(): void {
    this.rows().reverse();
  }
}
