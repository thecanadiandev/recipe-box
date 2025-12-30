import { Injectable, signal } from '@angular/core';
import { RecipeModel } from './models';
import { MOCK_RECIPES } from './mock-recipes';

@Injectable({
  providedIn: 'root',
})
export class Recipe {
  private readonly recipes = signal<RecipeModel[]>(MOCK_RECIPES);

  getRecipes(): RecipeModel[] {
    return this.recipes();
  }

  getRecipeById(id: number): RecipeModel {
    return this.recipes().find((item) => item.id === id)!;
  }

  addNewRecipe(recipe: Partial<RecipeModel>) {
    this.recipes.update((items) => [
      ...items,
      {
        id: +this.recipes().length + 1,
        name: recipe.name || '',
        description: recipe.description || '',
        isFavorite: recipe.isFavorite || false,
        ingredients: [],
        imgUrl: recipe.imgUrl || '',
      },
    ]);
  }
}
