import { Component } from '@angular/core';

export interface Product {
  id: string;
  title: string;
  unitPriceCents: number;
}

@Component({
  selector: 'app-quantity-card',
  standalone: true,
  template: '',
})
export class QuantityCardComponent {}
