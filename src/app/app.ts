import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('My recipe box');

  handleNext() {
    console.log('Next recipe button clicked');
  }

  handlePrevious() {
    console.log('Previous recipe button clicked');
  }
}
