import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface RegistrationRecord {
  id: number;
  name: string;
  email: string;
  plan: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class RegistrationStore {
  private http = inject(HttpClient);
  private api = 'https://localhost:7193/api/PlanRegistration';

  records = signal<RegistrationRecord[]>([]);

  load() {
    this.http.get<RegistrationRecord[]>(this.api).subscribe({
      next: res => this.records.set(res),
      error: err => console.error('Failed loading registrations:', err)
    });
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`).pipe(
      tap(() => {
        this.records.set(this.records().filter(r => r.id !== id));
      })
    );
  }

}
