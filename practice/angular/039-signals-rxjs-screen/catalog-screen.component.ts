import { Component } from '@angular/core';
import type { Observable } from 'rxjs';

export interface Product {
  id: string;
  title: string;
}

export abstract class CatalogApi {
  abstract read(categoryId: string): Observable<readonly Product[]>;
}

@Component({
  selector: 'app-catalog-screen',
  standalone: true,
  template: '',
})
export class CatalogScreenComponent {}
