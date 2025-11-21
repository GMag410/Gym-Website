import { Injectable, signal } from '@angular/core';
import { CartItem } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  // --- SIGNAL CART STATE ---
  cart = signal<CartItem[]>([]);

  constructor() {
    this.loadFromStorage();
  }

  // --- TOTAL PRICE ---
  total() {
    return this.cart().reduce((sum, item) =>
      sum + (item.price * item.quantity), 0
    );
  }

  // --- ADD ITEM ---
  addToCart(product: CartItem) {
    const current = this.cart();

    const existing = current.find(x => x.id === product.id);

    if (existing) {
      existing.quantity++;
    } else {
      current.push({ ...product, quantity: 1 });
    }

    this.cart.set([...current]);
    this.saveToStorage();
  }

  // --- REMOVE ITEM ---
  removeItem(productId: number) {
    this.cart.set(this.cart().filter(x => x.id !== productId));
    this.saveToStorage();
  }

  // --- CLEAR CART ---
  clearCart() {
    this.cart.set([]);
    this.saveToStorage();
  }

  // --- LOCAL STORAGE ---
  saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(this.cart()));
  }

  loadFromStorage() {
    const data = localStorage.getItem('cart');
    if (data) {
      this.cart.set(JSON.parse(data));
    }
  }
}
