import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './about.html',
  styleUrls: ['./about.css'],
})
export class About {

}
