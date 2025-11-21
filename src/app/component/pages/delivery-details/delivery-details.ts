import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CartService } from '../../../services/cart.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-delivery-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './delivery-details.html',
  styleUrls: ['./delivery-details.css']
})
export class DeliveryDetails {

  // Inject services
  fb = inject(FormBuilder);
  cartService = inject(CartService);
  http = inject(HttpClient);

  // Form
  form = this.fb.group({
    fullName: ['', Validators.required],
    phone: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
  });

  // Cart signals
  cart = this.cartService.cart;    // signal
  total = this.cartService.total(); // number getter

  submit() {
    if (this.form.invalid) return;

    const order = {
      customerName: this.form.value.fullName,
      phone: this.form.value.phone,
      address: this.form.value.address,
      city: this.form.value.city,
      items: this.cart(),
      totalPrice: this.total
    };

    this.http.post('https://localhost:7193/api/Delivery', order)
      .subscribe({
        next: () => alert('Order successfully placed!'),
        error: err => alert('Error submitting order.')
      });
  }
}
