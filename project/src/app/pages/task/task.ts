import { Component } from '@angular/core';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [],
  templateUrl: './task.html',
  styleUrls: ['./task.css'],
})
export class TaskComponent {
  validationLevel: 'none' | 'poor' | 'average' | 'good' = 'none';
  suggestion = '';

  get validationColor(): string {
    switch (this.validationLevel) {
      case 'poor':
        return '#dc2626';
      case 'average':
        return '#d97706';
      case 'good':
        return '#16a34a';
      default:
        return '#111827';
    }
  }

  get validationBorderColor(): string {
    switch (this.validationLevel) {
      case 'poor':
        return '#dc2626';
      case 'average':
        return '#d97706';
      case 'good':
        return '#16a34a';
      default:
        return '#e5e7eb';
    }
  }

  checkAi(storyTask: string, description: string): void {
    const storyText = (storyTask || '').trim();
    const descriptionText = (description || '').trim();

    if (!storyText && !descriptionText) {
      this.validationLevel = 'poor';
      this.suggestion = 'Please enter a story task and description before using AI validation.';
      return;
    }

    const score = this.calculateQualityScore(storyText, descriptionText);

    if (score <= 1) {
      this.validationLevel = 'poor';
      this.suggestion = 'The task is too short or unclear. Use a complete sentence with a clear action and expected result.';
    } else if (score === 2 || score === 3) {
      this.validationLevel = 'average';
      this.suggestion = 'The task is average. Add more detail or stronger action words to make it clearer.';
    } else {
      this.validationLevel = 'good';
      this.suggestion = 'Good job! The story task and description are clear and actionable.';
    }
  }

  private calculateQualityScore(storyText: string, descriptionText: string): number {
    let score = 0;
    const combined = `${storyText} ${descriptionText}`.trim();

    if (combined.length >= 40) {
      score++;
    }

    if (descriptionText.length >= 30) {
      score++;
    }

    if (/(\bfix\b|\bimplement\b|\bcreate\b|\bupdate\b|\bremove\b|\bresolve\b|\badd\b|\bimprove\b|\bverify\b|\breview\b|\btest\b)/i.test(combined)) {
      score++;
    }

    if (/[.?!]$/.test(descriptionText) || /[.?!]$/.test(storyText)) {
      score++;
    }

    return Math.min(score, 4);
  }
}
