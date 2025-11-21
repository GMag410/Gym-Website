import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; // Used for building and validating reactive forms
import { ActivatedRoute } from '@angular/router'; // Used to read route and query parameters from the URL
import { PlanEmojiPipe } from '../pipes/plan-emoji-pipe';
import { PlanRegistrationService } from '../../../services/plan-registration.service';

@Component({
  selector: 'app-register',
  standalone: true,  // Means it doesn't depend on an Angular module (self-contained)
  imports: [CommonModule, ReactiveFormsModule, PlanEmojiPipe],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],  // CSS styles specific to this component
})
export class Register implements OnInit {
  private fb = inject(FormBuilder);  // Used to create and manage form controls
  private route = inject(ActivatedRoute); // Used to access query parameters
  private planService = inject(PlanRegistrationService);

  registerForm!: FormGroup; // Holds the reactive form structure
  submitted = false;  // Tracks whether the form has been submitted
  selectedPlan = signal<string | null>(null);  // Signal stores the selected plan name from the URL (reactive variable)

  ngOnInit(): void {
    // Initialize reactive form structure and validation rules
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/^[A-Za-z\s]+$/)]],
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
    });

    
    // Get selected plan from URL query params
    this.route.queryParams.subscribe(params => {
      const plan = params['plan'] as string | null; // Explicitly type it

      if (plan) {
        this.selectedPlan.set(plan); // Set the plan when it exists
        console.log('Selected plan:', plan);
      } else {
        this.selectedPlan.set(''); // Set an empty string when null
        console.log('No plan found in URL');
      }
    });
  }

OnSubmit(): void {
  this.submitted = true;

  if (this.registerForm.invalid) return;

  const body = {
    name: this.registerForm.value.name,
    email: this.registerForm.value.email,
    plan: this.selectedPlan() || 'Basic',
    createdAt: new Date().toISOString()
  };

  this.planService.register(body).subscribe({
    next: () => {
      alert(` Registration saved for ${body.plan}!`);
      this.registerForm.reset();
      this.submitted = false;
    },
    error: (err) => {
      console.error(' Registration failed:', err);
      alert('Registration failed. Check console.');
    }
  });
}
}
