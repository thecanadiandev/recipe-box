import { Component, computed, signal } from '@angular/core';
import { MOCK_RECIPES } from '../mock-recipes';
import { RecipeDetail } from '../recipe-detail/recipe-detail';
import { RecipeModel } from '../models';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recipe-list',
  imports: [RecipeDetail, FormsModule],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList {
  protected recipe = signal<RecipeModel | null>(null);
  protected searchTerm = signal('');
  protected readonly filteredRecipes = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return [];

    return MOCK_RECIPES.filter((item) => item.name.toLowerCase().startsWith(term));
  });

  protected handleFormsChange(value: string) {
    this.searchTerm.set(value);
  }

  protected handleSelectionChange(recipe: RecipeModel) {
    this.recipe.set(recipe);
    this.searchTerm.set('');
  }
}
