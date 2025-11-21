import { Component, computed, inject, OnInit, signal } from "@angular/core";
import { MyProduct } from "../../../models/my-product.model";
import { DeliveryService } from "../../../services/delivery.service";
import { RegistrationStore } from "../../../services/registration-store.service";
import { ContactStore } from "../../../services/contact-store.service";
import { ProductStore } from "../../../services/product-store";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})

export class AdminComponent implements OnInit {

  store = inject(ProductStore);
  contactStore = inject(ContactStore);
  registrationStore = inject(RegistrationStore);
  deliveryService = inject(DeliveryService);

  // Tabs
  activeTab = signal<'products' | 'messages' | 'registrations' | 'delivery'>('products');

  // Search
  searchText = signal('');

  ngOnInit() {
    this.contactStore.load();
    this.registrationStore.load();
    this.deliveryService.loadOrders();
  }

  // FILTERED DATA
  filteredProducts = computed(() => {
    const s = this.searchText().toLowerCase();
    return this.store.products().filter((p: { name: string; category: string; }) =>
      p.name.toLowerCase().includes(s) ||
      p.category.toLowerCase().includes(s)
    );
  });

  filteredMessages = computed(() => {
    const s = this.searchText().toLowerCase();
    return this.contactStore.messages().filter((m: { name: string; email: string; message: string; }) =>
      m.name.toLowerCase().includes(s) ||
      m.email.toLowerCase().includes(s) ||
      m.message.toLowerCase().includes(s)
    );
  });

  filteredRegistrations = computed(() => {
    const s = this.searchText().toLowerCase();
    return this.registrationStore.records().filter((r: { name: string; email: string; plan: string; }) =>
      r.name.toLowerCase().includes(s) ||
      r.email.toLowerCase().includes(s) ||
      r.plan.toLowerCase().includes(s)
    );
  });

  // Filtered delivery orders
  filteredDeliveries = computed(() => {
    const s = this.searchText().toLowerCase();
    return this.deliveryService.orders().filter((o: { customerName: string; phone: string; city: string; }) =>
      o.customerName.toLowerCase().includes(s) ||
      o.phone.toLowerCase().includes(s) ||
      o.city.toLowerCase().includes(s)
    );
  });

  // DELETE
  deleteMessage(id: number) {
    this.contactStore.delete(id).subscribe();
  }

  deleteRegistration(id: number) {
    this.registrationStore.delete(id).subscribe();
  }

  // — Delete delivery
  deleteDelivery(id: number) {
    this.deliveryService.deleteOrder(id).subscribe({
      next: () => this.deliveryService.loadOrders(),
      error: () => alert("Failed to delete delivery order")
    });
  }

  // PRODUCT LOGIC
  newProduct = signal<Partial<MyProduct>>({
    name: '',
    imageUrl: '',
    category: '',
    price: 0,
    description: '',
    stock: 0,
  });

  editingId = signal<number | null>(null);
  editProduct = signal<Partial<MyProduct>>({});

  // ----- DELIVERY EDIT SIGNALS (single source of truth + aliases) -----
  // underlying signals
  private _deliveryEditingId = signal<number | null>(null);
  private _deliveryEditPayload = signal<any>({});

  // public aliases (template or other code may reference any of these names)
  // ID aliases:
  deliveryEditingId = this._deliveryEditingId;   // common name used in some templates
  editingDeliveryId = this._deliveryEditingId;   // other variant
  deliveryEditId = this._deliveryEditingId;      // variant from error log

  // payload aliases:
  editDelivery = this._deliveryEditPayload;      // used in many snippets
  deliveryEdit = this._deliveryEditPayload;      // alternate name

  // ----------------- product methods -----------------
  addProduct() {
    const data = this.newProduct();
    if (!data.name || !data.category || !data.price || !data.description) {
      alert('Fill in all fields.');
      return;
    }

    this.store.addProduct(data as MyProduct).subscribe({
      next: () => {
        this.newProduct.set({
          name: '',
          imageUrl: '',
          category: '',
          price: 0,
          description: '',
          stock: 0,
        });
      },
      error: (err: { message: string; }) => alert('Failed to add product: ' + err.message)
    });
  }

  startEdit(product: MyProduct) {
    this.editingId.set(product.id);
    this.editProduct.set({ ...product });
  }

  cancelEdit() {
    this.editingId.set(null);
    this.editProduct.set({});
  }

  saveEdit(id: number) {
    const updated = this.editProduct();
    this.store.updateProduct(id, updated as MyProduct).subscribe({
      next: () => this.cancelEdit(),
      error: (err: { message: string; }) => alert('Failed to update: ' + err.message),
    });
  }

  deleteProduct(id: number) {
    this.store.deleteProduct(id).subscribe({
      error: (err: { message: string; }) => alert('Delete failed: ' + err.message)
    });
  }

  // ----------------- DELIVERY: start / cancel / save -----------------
  startDeliveryEdit(order: any) {
    // set underlying id & payload
    this._deliveryEditingId.set(order.id);
    // clone the order into the edit payload so changes are isolated
    this._deliveryEditPayload.set({ ...order });
  }

  cancelDeliveryEdit() {
    this._deliveryEditingId.set(null);
    this._deliveryEditPayload.set({});
  }

  saveDeliveryEdit(id: number) {
    const updated = this._deliveryEditPayload();

    this.deliveryService.updateOrder(id, updated).subscribe({
      next: () => {
        // refresh and close edit mode
        this.deliveryService.loadOrders();
        this.cancelDeliveryEdit();
      },
      error: (err: { message: any; }) => alert('Failed to update delivery order: ' + (err?.message ?? err))
    });
  }

  // ----------------- INPUT HANDLERS -----------------
  onSearchChange(e: any) {
    this.searchText.set(e.target.value);
  }

  onNewNameChange(e: any) {
    this.newProduct.update(p => ({ ...p, name: e.target.value }));
  }

  onNewCategoryChange(e: any) {
    this.newProduct.update(p => ({ ...p, category: e.target.value }));
  }

  onNewPriceChange(e: any) {
    this.newProduct.update(p => ({ ...p, price: +e.target.value }));
  }

  onNewStockChange(event: any) {
    const value = +event.target.value;
    this.newProduct.update(p => ({ ...p, stock: value }));
  }

  onNewImageUrlChange(e: any) {
    this.newProduct.update(p => ({ ...p, imageUrl: e.target.value }));
  }

  onNewDescriptionChange(e: any) {
    this.newProduct.update(p => ({ ...p, description: e.target.value }));
  }

  onEditNameChange(e: any) {
    this.editProduct.update(x => ({ ...x, name: e.target.value }));
  }

  onEditCategoryChange(e: any) {
    this.editProduct.update(x => ({ ...x, category: e.target.value }));
  }

  onEditPriceChange(e: any) {
    this.editProduct.update(x => ({ ...x, price: +e.target.value }));
  }

  onEditStockChange(e: any) {
    this.editProduct.update(x => ({ ...x, stock: e.target.value }));
  }

  onEditImageUrlChange(e: any) {
    this.editProduct.update(x => ({ ...x, imageUrl: e.target.value }));
  }

  // delivery edit form handlers — update the edit payload signal
  onEditDeliveryName(e: any) {
    this._deliveryEditPayload.update(x => ({ ...x, customerName: e.target.value }));
  }

  onEditDeliveryPhone(e: any) {
    this._deliveryEditPayload.update(x => ({ ...x, phone: e.target.value }));
  }

  onEditDeliveryAddress(e: any) {
    this._deliveryEditPayload.update(x => ({ ...x, address: e.target.value }));
  }

  onEditDeliveryCity(e: any) {
    this._deliveryEditPayload.update(x => ({ ...x, city: e.target.value }));
  }

}
