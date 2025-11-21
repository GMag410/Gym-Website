import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Plan } from '../models/plan.model'; // Imports the 'Plan' model (data structure/interface)
import { tap } from 'rxjs/operators'; // 'tap' lets you perform side effects in an Observable chain (without changing the data)

// Marks this class as available to be injected throughout the app
@Injectable({
  providedIn: 'root', // Makes the service a singleton — available everywhere in the app
})
export class PlansService {
  // Define a *signal* that holds an array of Plan objects.
  // store reactive data — when you update them, any component using them automatically updates too.
  private _plans = signal<Plan[]>([]); 

  // Inject HttpClient so we can make API calls to load plan data
  constructor(private http: HttpClient) {}

loadPlans() {
  this.http.get<Plan[]>('https://localhost:7193/api/Plan')
    .pipe(
      tap(plans => {
        console.log("Loaded plans ➜", plans); 
        this._plans.set(plans);
      })
    )
    .subscribe();
  }

   // Expose the plans as a *readonly signal* — components can observe it but not directly modify it.
  plans = this._plans.asReadonly();
}
