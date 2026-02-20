import { Component, signal, effect } from '@angular/core';
import { EventInputComponent } from './components/event-input/event-input.component';
import { DateInputComponent } from './components/date-input/date-input.component';
import { QuoteComponent } from './components/quote/quote.component';
import { CountdownComponent } from './components/countdown/countdown.component';
import { FitTextDirective } from './directives/fit-text.directive';

@Component({
  selector: 'app-root',
  imports: [
    EventInputComponent,
    DateInputComponent,
    QuoteComponent,
    CountdownComponent,
    FitTextDirective,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class App {
  private readonly STORAGE_DATE = 'selected-date';
  private readonly STORAGE_EVENT = 'event-name';

  selectedDate = signal<string>(this.loadFromStorage(this.STORAGE_DATE, ''));
  eventName = signal<string>(this.loadFromStorage(this.STORAGE_EVENT, ''));

  constructor() {
    // Save to localStorage whenever signals change
    effect(() => {
      localStorage.setItem(this.STORAGE_DATE, this.selectedDate());
    });

    effect(() => {
      localStorage.setItem(this.STORAGE_EVENT, this.eventName());
    });
  }

  private loadFromStorage(key: string, defaultValue: string): string {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(key);
      return stored !== null ? stored : defaultValue;
    }
    return defaultValue;
  }

  onDateChange(date: string) {
    this.selectedDate.set(date);
  }

  onEventChange(event: string) {
    this.eventName.set(event || '');
  }
}
