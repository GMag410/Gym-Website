import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../../services/contact.service';
// FormBuilder helps create forms easily
// FormGroup represents the form model
// ReactiveFormsModule enables reactive form features
// Validators provides built-in validation rules

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
})
export class Contact {
  // The main form group for the contact form
  contactForm!: FormGroup;
  submitted = false;   // Tracks whether the form has been submitted

  

  // Injecting Angular's FormBuilder service to simplify form creation
  constructor(private fb: FormBuilder, private contactService : ContactService){
    // Initializing the form with form controls and validation rules
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/^[A-Za-z\s]+$/)]], //only letters and spaces
      email: ['', [Validators.required, Validators.email,  Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]], // extra safety check
      message: ['', [Validators.required, Validators.minLength(10)]],
    })
  }

  // Method called when the user submits the form
 onSubmit(){
  this.submitted = true;

  if(this.contactForm.valid){
    this.contactService.sendMessage(this.contactForm.value).subscribe({
      next: () => {
        alert('Message sent successfully!');
        this.contactForm.reset();
        this.submitted = false;
      },
      error: err => {
        console.error(err);
        alert('Failed to send message.');
      }
    });
  }
 }
}