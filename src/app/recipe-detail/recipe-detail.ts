import { Component, computed, inject, input, signal } from '@angular/core';
import { RecipeModel } from '../models';
import { Recipe } from '../recipe';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-recipe-detail',
  imports: [],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css',
})
export class RecipeDetail {
  protected activatedRoute = inject(ActivatedRoute);
  private readonly recipeId = this.activatedRoute.snapshot.params['id'];
  private recipeService = inject(Recipe);
  protected readonly recipe = this.recipeService.getRecipeById(+this.recipeId);

  protected readonly servings = signal<number>(1);
  protected readonly adjustedIngredients = computed(() => {
    return this.recipe.ingredients.map((ing) => {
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
