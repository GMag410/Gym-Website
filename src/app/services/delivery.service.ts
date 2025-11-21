import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DeliveryService {

  private baseUrl = 'https://localhost:7193/api/Delivery';

  orders = signal<any[]>([]);

  constructor(private http: HttpClient) { }

  loadOrders() {
    this.http.get<any[]>(this.baseUrl).subscribe({
      next: res => this.orders.set(res),
      error: err => console.error('Failed to load delivery orders', err)
    });
  }
  
  updateOrder(id: number, data: any) {
  return this.http.put(`/api/delivery/${id}`, data);
}

  deleteOrder(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
