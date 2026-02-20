import { Component, output, model } from '@angular/core';
import { IonInput } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-date-input',
  imports: [IonInput, FormsModule],
  templateUrl: './date-input.component.html',
  styleUrls: ['./date-input.component.scss'],
})
export class DateInputComponent {
  dateTitle = model<string>('');
  dateChange = output<string>();

  onDateChange() {
    this.dateChange.emit(this.dateTitle());
  }
}
