import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MOCK_RECIPES } from './mock-recipes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('My recipe box');
  protected readonly recipe = signal(MOCK_RECIPES[0]);
  protected servings = signal<number>(1);

  handleNext() {
    this.recipe.set(MOCK_RECIPES[1]);
  }

  handlePrevious() {
    this.recipe.set(MOCK_RECIPES[0]);
  }

  protected addServings() {
    this.servings.update((c) => c + 1);
  }

  protected removeServings() {
    this.servings.update((c) => c - 1);
  }
}
