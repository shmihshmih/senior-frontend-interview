import { Component } from '@angular/core';

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  template: `
    <h1>Каталог</h1>
    <ul>
      @for (product of products; track product.id) {
        <li>{{ product.title }}</li>
      }
    </ul>
  `,
})
export class CatalogPageComponent {
  readonly products = [
    { id: 'a', title: 'Чайник' },
    { id: 'b', title: 'Кружка' },
  ];
}
