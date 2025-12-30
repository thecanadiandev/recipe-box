import { Routes } from '@angular/router';
import { RecipeList } from './recipe-list/recipe-list';
import { RecipeDetail } from './recipe-detail/recipe-detail';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home },
  {
    path: 'recipes',
    component: RecipeList,
  },
  {
    path: 'recipes/:id',
    component: RecipeDetail,
  },
];
