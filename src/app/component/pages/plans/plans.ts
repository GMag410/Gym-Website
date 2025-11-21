import { Component, OnInit, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlansService } from '../../../services/plans.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-plans',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './plans.html',
  styleUrls: ['./plans.css'],
})
export class PlansComponent implements OnInit {

  private plansService = inject(PlansService);
  private router = inject(Router);

  // Computed signal that tracks the plans from the service
  plans = computed(() => this.plansService.plans());

  ngOnInit(): void {
    //  Load the plans from the fake API (InMemoryWebApi)
    this.plansService.loadPlans();
  }

  //Navigate to register with plan name
  selectPlan(planName: string){
    this.router.navigate(['/register'], {queryParams: {plan: planName}});
  } 
}