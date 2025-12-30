import { Component, computed, inject, signal } from '@angular/core';
import { RecipeModel } from '../models';
import { FormsModule } from '@angular/forms';
import { Recipe } from '../recipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recipe-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList {
  protected readonly recipeService = inject(Recipe);
  protected recipe = signal<RecipeModel | null>(null);
  protected searchTerm = signal('');
  protected readonly filteredRecipes = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return [];

    return this.recipeService
      .getRecipes()
      .filter((item) => item.name.toLowerCase().startsWith(term));
  });

  protected handleSelectionChange(recipe: RecipeModel) {
    const selectedRecipe = this.recipeService.getRecipeById(recipe.id);
    this.recipe.set(selectedRecipe);
    this.searchTerm.set('');
  }
}
