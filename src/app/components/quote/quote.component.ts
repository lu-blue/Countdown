import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { IonSpinner } from '@ionic/angular/standalone';
import { FitTextDirective } from '../../directives/fit-text.directive';

interface QuoteResponse {
  id: number;
  quote: string;
  author: string;
}

@Component({
  selector: 'app-quote',
  imports: [CommonModule, IonSpinner, FitTextDirective],
  templateUrl: './quote.component.html',
  styleUrls: ['./quote.component.scss'],
})
export class QuoteComponent implements OnInit {
  quote = signal<string>('');
  isLoading = signal<boolean>(true);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchQuote();
  }

  fetchQuote(): void {
    this.isLoading.set(true);
    this.http.get<QuoteResponse>('https://dummyjson.com/quotes/random').subscribe({
      next: (data) => {
        this.quote.set(data.quote);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error fetching quote:', error);
        this.quote.set('Failed to load quote');
        this.isLoading.set(false);
      },
    });
  }
}
