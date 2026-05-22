import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { CategoriesService } from '../../service/categories.service';
import { IBrand_Category } from '../../../core/model/data';

@Component({
  selector: 'app-sub-categories',
  imports: [RouterLink],
  templateUrl: './sub-categories.component.html',
  styleUrl: './sub-categories.component.css',
})
export class SubCategoriesComponent implements OnInit {
  activeRouterS = inject(ActivatedRoute)
  categoriesS = inject(CategoriesService);
  category = signal<IBrand_Category>({} as IBrand_Category);
  subCategories:WritableSignal<IBrand_Category[]> = signal([]);
  categoriesName:WritableSignal<string> = signal("");
  NumsubCategories:WritableSignal<number> = signal(0);
  isLoading = signal(true);

  ngOnInit(){
    this.activeRouterS.params.subscribe({
      next:(n:any)=>{
        this.categoriesS.getSpecificCategory(n.categoryId).subscribe({
          next:(n:any)=>{
            this.category.set(n.data);
          }
        })
        this.categoriesS.getAllSubCategoriesOnCategory(n.categoryId).subscribe({
          next:(n:any)=>{
            this.subCategories.set(n.data);
            this.isLoading.set(false);
          },
          error:(e:any)=>{
            console.log(e)
            this.isLoading.set(false);
          }
        })
        this.categoriesS.getSpecificCategory(n.categoryId).subscribe({
          next:(n:any)=>{
            this.categoriesName.set(n.data.name)
          }
        })
      }
    })
  }
}
