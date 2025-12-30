import { Component, computed, signal } from '@angular/core';
import { MOCK_RECIPES } from '../mock-recipes';
import { RecipeDetail } from '../recipe-detail/recipe-detail';

@Component({
  selector: 'app-recipe-list',
  imports: [RecipeDetail],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList {
  protected readonly recipe = signal(MOCK_RECIPES[0]);

  handleNext() {
    this.recipe.set(MOCK_RECIPES[1]);
  }

  handlePrevious() {
    this.recipe.set(MOCK_RECIPES[0]);
  }
}
