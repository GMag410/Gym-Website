import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { ContactMessage } from '../models/contact-store.model';

@Injectable({ providedIn: 'root' })
export class ContactStore {
  private http = inject(HttpClient);
  private api = 'https://localhost:7193/api/Contact';

  messages = signal<ContactMessage[]>([]);

  load() {
    this.http.get<ContactMessage[]>(this.api).subscribe({
      next: res => this.messages.set(res),
      error: err => console.error('Failed loading contact messages:', err)
    });
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`).pipe(
      tap(() => {
      this.messages.set(this.messages().filter(m => m.id !== id));
      })
    );
  }

}
