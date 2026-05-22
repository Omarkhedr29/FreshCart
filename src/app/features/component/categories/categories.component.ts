import { Component, inject, signal, WritableSignal } from '@angular/core';
import { CategoriesService } from '../../service/categories.service';
import { IBrand_Category } from '../../../core/model/data';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-categories',
  imports: [RouterLink],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent {
  categoriesS = inject(CategoriesService);
  categories:WritableSignal<IBrand_Category[]> = signal([]);
  isLoading = signal(true);

  constructor() { 
    this.categoriesS.getAllCategories().subscribe({
      next:(n:any)=>{
        this.categories.set(n.data);
        this.isLoading.set(false);
      }
    })
  }
}
