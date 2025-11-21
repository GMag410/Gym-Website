import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ProductStore } from '../../../services/product-store';
import { MyProduct } from '../../../models/my-product.model';
import { Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shop.html',
  styleUrls: ['./shop.css'],
})
export class Shop {
  // Inject ProductStore service
  store = inject(ProductStore);
  router = inject(Router);

  // Inject the new CartService
  cartService = inject(CartService);

  // Use the store signal directly
  products = this.store.products;

  // Category filter
  selectedCategory = signal<string>('');

  // Popup
  showPopup = signal(false);
  popupMessage = signal('');

  // AUTO-LOAD CART FROM SERVICE
  cart = this.cartService.cart;
  total = computed(() => this.cartService.total().toFixed(2));  // <-- stays computed

  // Derived category list

  uniqueCategories = computed(() => {
    const products = this.products();

    // Normalize categories: trim spaces and lowercase
    const normalized = products.map(p => p.category.trim().toLowerCase());

    // Remove duplicates
    const unique = Array.from(new Set(normalized));

    // Format for display: capitalize first letter of each word
    return unique.map(cat =>
      cat
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    );
  });

  // Filtered products
  get filteredProducts() {
    const selected = this.selectedCategory();
    return this.products().filter((p) =>
      selected ? p.category === selected : true
    );
  }

  // Category changed
  onCategoryChange(event: Event) {
    this.selectedCategory.set((event.target as HTMLSelectElement).value);
  }

  // Add to cart (same logic)
  addToCart(product: MyProduct) {
    if (product.stock <= 0) {
      this.showFeedback(`${product.name} is out of stock`);
      return;
    }

    // Call cartService instead of local array
    this.cartService.addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl
    });

    this.showFeedback(`${product.name} added to cart`);
  }

  // Remove from cart
  removeFromCart(id: number) {
    this.cartService.removeItem(id);
    this.showFeedback('Item removed from cart');
  }

  // Increase quantity
  increaseQty(id: number) {
    const item = this.cart().find((p) => p.id === id);
    if (!item) return;

    if (item.quantity >= 7) {
      this.showFeedback('Max quantity reached');
      return;
    }

    this.cartService.addToCart(item); // Add again = increase qty
  }

  // Decrease quantity
  decreaseQty(id: number) {
    const item = this.cart().find((p) => p.id === id);
    if (!item) return;

    if (item.quantity <= 1) return;

    // decrement manually
    item.quantity--;
    this.cartService.cart.set([...this.cart()]);
    this.cartService.saveToStorage();
  }

  // Checkout
  proceedToCheckout() {
    this.router.navigate(['/delivery'], {
      state: {
        cart: this.cart(),
        total: this.total()
      }
    });
  }

  // Popup feedback
  private showFeedback(message: string) {
    this.popupMessage.set(message);
    this.showPopup.set(true);
    setTimeout(() => this.showPopup.set(false), 2000);
  }
}
