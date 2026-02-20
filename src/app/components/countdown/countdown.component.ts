import { Component, input, effect, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FitTextDirective } from '../../directives/fit-text.directive';

@Component({
  selector: 'app-countdown',
  imports: [CommonModule, FitTextDirective],
  templateUrl: './countdown.component.html',
  styleUrls: ['./countdown.component.scss'],
})
export class CountdownComponent implements OnDestroy {
  targetDate = input<string>('');
  countdownText = signal<string>('');
  private intervalId: any;

  constructor() {
    effect(() => {
      const date = this.targetDate();
      if (date) {
        this.startCountdown();
      } else {
        this.stopCountdown();
        this.countdownText.set('');
      }
    });
  }

  ngOnDestroy(): void {
    this.stopCountdown();
  }

  private startCountdown(): void {
    this.stopCountdown();
    this.updateCountdown();
    this.intervalId = setInterval(() => {
      this.updateCountdown();
    }, 1000);
  }

  private stopCountdown(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private updateCountdown(): void {
    const dateValue = this.targetDate();
    if (!dateValue) {
      this.countdownText.set('');
      return;
    }

    const now = new Date();
    const target = new Date(dateValue);
    const diff = target.getTime() - now.getTime();

    if (diff <= 0) {
      this.countdownText.set('Event has passed!');
      this.stopCountdown();
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    this.countdownText.set(`${days} days, ${hours} h, ${minutes} m, ${seconds} s`);
  }
}
