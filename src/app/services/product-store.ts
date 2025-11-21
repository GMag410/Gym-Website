import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MyProduct } from '../models/my-product.model';
import {tap} from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ProductStore {
  private apiUrl = 'https://localhost:7193/api/Products';

  // Holds all product data
  private _products = signal<MyProduct[]>([]);
  products = this._products;

  constructor(private http: HttpClient) {
    this.loadProducts();
  }

  // LOAD ALL PRODUCTS
  loadProducts() {
    this.http.get<MyProduct[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.products.set(data);
        console.log('Loaded products:', data);
      },
      error: (err) =>
        console.error(' Failed to load products:', err),
    });
  }

  // ADD PRODUCT
  addProduct(product: MyProduct) {
    return this.http.post<MyProduct>(this.apiUrl, product).pipe(
      tap(newProduct =>
        this._products.update(list => [...list, newProduct])
      )
    );
  }

  // UPDATE PRODUCT
  updateProduct(id: number, product: Partial<MyProduct>) {
    return this.http.put<MyProduct>(`${this.apiUrl}/${id}`, product).pipe(
      tap(updated =>
        this._products.update(list =>
          list.map(p => (p.id === id ? { ...p, ...updated } : p))
        )
      )
    );
  }

  // DELETE PRODUCT
  deleteProduct(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() =>
        this._products.update(list => list.filter(p => p.id !== id))
      )
    );
  }
}