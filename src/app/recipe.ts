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
}
