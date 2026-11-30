import { Component, inject, input, signal } from '@angular/core';

export abstract class FavoritesApi {
  abstract add(id: string): boolean;
}

@Component({
  selector: 'app-favorite-button',
  standalone: true,
  template: `
    <button type="button" (click)="add()">В избранное: {{ productName() }}</button>
    <p role="status">{{ message() }}</p>
  `,
})
export class FavoriteButtonComponent {
  private readonly favorites = inject(FavoritesApi);
  readonly productId = input.required<string>();
  readonly productName = input.required<string>();
  readonly message = signal('');

  add(): void {
    this.message.set(
      this.favorites.add(this.productId()) ? 'В избранном' : 'Не удалось добавить',
    );
  }
}
