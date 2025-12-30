import { Component, computed, input, signal } from '@angular/core';
import { RecipeModel } from '../models';

@Component({
  selector: 'app-recipe-detail',
  imports: [],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css',
})
export class RecipeDetail {
  recipe = input.required<RecipeModel>();
  protected servings = signal<number>(1);
  protected readonly adjustedIngredients = computed(() => {
    return this.recipe().ingredients.map((ing) => {
      return {
        ...ing,
        quantity: ing.quantity * this.servings(),
      };
    });
  });
  protected addServings() {
    this.servings.update((c) => c + 1);
  }

  protected removeServings() {
    this.servings.update((c) => c - 1);
  }
}
