import { Component, model, output } from '@angular/core';
import { IonInput } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-input',
  imports: [IonInput, FormsModule],
  templateUrl: './event-input.component.html',
  styleUrls: ['./event-input.component.scss'],
})
export class EventInputComponent {
  eventTitle = model<string>('');
  eventChange = output<string>();

  onEventChange() {
    this.eventChange.emit(this.eventTitle());
  }
}
