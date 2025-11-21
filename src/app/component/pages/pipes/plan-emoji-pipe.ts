import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'planEmoji',
  standalone: true
})
export class PlanEmojiPipe implements PipeTransform {

  transform(planName: string | null): string {
    if (!planName) return '';
    switch (planName.toLowerCase()) {
      case 'basic':
        return planName + ' 🏋️';  // weightlifter for Basic
      case 'pro':
        return planName + ' 💪';  // strong arm for Pro
      case 'elite':
        return planName + ' 👑';  // crown for Elite
      default:
        return planName + ' 💥'; // fallback emoji
    }
  }

}
