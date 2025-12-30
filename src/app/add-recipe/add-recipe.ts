import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Recipe } from '../recipe';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-recipe',
  imports: [ReactiveFormsModule, MatButtonModule],
  templateUrl: './add-recipe.html',
  styleUrl: './add-recipe.css',
})
export class AddRecipe {
  private readonly fb = inject(FormBuilder);
  private readonly recipeService = inject(Recipe);
  private readonly router = inject(Router);
  addRecipeForm!: FormGroup;

  get recipeName() {
    return this.addRecipeForm.get('name');
  }

  get recipeDescription() {
    return this.addRecipeForm.get('description');
  }

  get isNameInvalid() {
    return this.recipeName?.errors?.['required'] && this.recipeName.touched;
  }

  get isDescriptionInvalid() {
    return this.recipeDescription?.errors?.['required'] && this.recipeDescription.touched;
  }

  ngOnInit() {
    this.addRecipeForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      imgUrl: [''],
      isFavorite: [false],
    });
  }

  onSubmit() {
    if (this.addRecipeForm.valid) {
      // submit form
      console.log(this.addRecipeForm.value);
      this.recipeService.addNewRecipe(this.addRecipeForm.value);
      this.router.navigateByUrl('/recipes');
    }
  }
}
