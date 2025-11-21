import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-more-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './more-info.html',
  styleUrls: ['./more-info.css'],
})
export class MoreInfo {
   trainers = [
    {
      name: 'Amy Lee',
      image: 'https://www.ommagazine.com/wp-content/uploads/2021/11/chinese-yoga-teacher-800x451.jpg',
      description: 'Certified yoga instructor focusing on flexibility, balance, and mindfulness.'
    },
    {
      name: 'Corey Taylor',
      image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e',
      description: 'Strength and conditioning coach with 8 years of experience helping athletes perform their best.'
    },
    {
      name: 'Joey J',
      image: 'https://media.istockphoto.com/id/615883260/photo/difficult-doesnt-mean-impossible.jpg?s=612x612&w=0&k=20&c=cAEJvjTFRuF9H9gRov1Aj4X4I6xV6DSvMwWsf-2IW-0=',
      description: 'Personal trainer specializing in weight loss and endurance training.'
    }
  ];
}
