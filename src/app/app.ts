import { Component, ModuleWithProviders, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./component/pages/navbar/navbar";
// Importing AOS for scroll animations
import AOS from 'aos';
import 'aos/dist/aos.css';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit{
  // ngOnInit() runs once when the component is initialized
  ngOnInit(): void {
    // Initialize AOS (Animate on Scroll) library
    AOS.init({ duration: 1000 }); // 1000ms animation duration
  }

  // Using Angular Signals (modern reactive state feature)
  protected readonly title = signal('gym-website');
}