import { Component, computed, signal } from '@angular/core';
import { MOCK_RECIPES } from '../mock-recipes';

@Component({
  selector: 'app-recipe-list',
  imports: [],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList {
  protected readonly recipe = signal(MOCK_RECIPES[0]);
  protected servings = signal<number>(1);
  protected readonly adjustedIngredients = computed(() => {
    return this.recipe().ingredients.map((ing) => {
      return {
        ...ing,
        quantity: ing.quantity * this.servings(),
      };
    });
  });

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
