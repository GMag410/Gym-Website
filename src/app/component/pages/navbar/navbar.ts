import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from "@angular/router";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  imports: [RouterOutlet, RouterModule]
})
export class NavbarComponent {

  // Boolean property to track the visibility of the mobile navigation menu
  // false = menu hidden (default), true = menu visible
  menuActive = false;

  toggleMenu() {
    this.menuActive = !this.menuActive;  // Toggles the state each time user clicks
  }
}
