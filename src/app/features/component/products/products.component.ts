import { Component, inject, signal, WritableSignal, } from '@angular/core';
import { ProductCartComponent } from "../product-cart/product-cart.component";
import { ProductsService } from '../../service/products.service';
import { IBrand_Category, IProduct } from '../../../core/model/data';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BrandsService } from '../../service/brands.service';
import { CategoriesService } from '../../service/categories.service';

@Component({
  selector: 'app-products',
  imports: [ProductCartComponent, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  activeRouterS = inject(ActivatedRoute);
  routerS = inject(Router);
  productS = inject(ProductsService);
  product:WritableSignal<IProduct[]> = signal([]);
  brandS = inject(BrandsService);
  currentBrand: WritableSignal<IBrand_Category | null> = signal(null);
  categoryS = inject(CategoriesService);
  currentSubCategory: WritableSignal<IBrand_Category | null> = signal(null);
  currentCategory: WritableSignal<IBrand_Category | null> = signal(null);
  isLoading = signal(true);


  ngOnInit(){
    this.activeRouterS.queryParams.subscribe({
      next:(n)=>{
        if(n['brand']){
          this.currentSubCategory.set(null)
          this.currentCategory.set(null)
          this.brandS.getSpecificBrand(n['brand']).subscribe({
            next:(n:any)=>{
              this.currentBrand.set(n.data);
              this.isLoading.set(false);
            },error:(e:any)=>{
              console.log(e);
              this.routerS.navigate(['/products']);
            }
          })
          this.productS.getAllProducts({brand:n['brand']}).subscribe({
            next:(n:any)=>{
              this.product.set(n.data);
              this.isLoading.set(false);
            },error:(e:any)=>{
              console.log( e);
              this.isLoading.set(false);
            }
          })
        }else if(n['category']){
          this.currentBrand.set(null)
          this.currentSubCategory.set(null)
          this.categoryS.getSpecificCategory(n['category']).subscribe({
            next:(n:any)=>{
              this.currentCategory.set(n.data);
              this.isLoading.set(false);
            },error:(e:any)=>{
              console.log(e);
              this.routerS.navigate(['/products']);
            }
          })
          this.productS.getAllProducts({category:n['category']}).subscribe({
            next:(n:any)=>{
              this.product.set(n.data);
              this.isLoading.set(false);
            },error:(e:any)=>{
              console.log(e);
              this.isLoading.set(false);
            }
          })
        }else if(n['subcategory']){
          this.currentBrand.set(null)
          this.currentCategory.set(null)
          this.categoryS.getSpecificSubCategory(n['subcategory']).subscribe({
            next:(n:any)=>{
              this.currentSubCategory.set(n.data);
              this.isLoading.set(false);
            },error:(e:any)=>{
              console.log(e);
              this.routerS.navigate(['/products']);
            }
          })
          this.productS.getAllProducts({subcategory:n['subcategory']}).subscribe({
            next:(n:any)=>{
              this.product.set(n.data);
              this.isLoading.set(false);
            },error:(e:any)=>{
              console.log( e);
              this.isLoading.set(false);
            }
          })
        }else{
          this.currentBrand.set(null)
          this.currentSubCategory.set(null)
          this.productS.getAllProducts().subscribe({
            next:(n:any)=>{
              this.product.set(n.data);
              this.isLoading.set(false);
            },error:(e:any)=>{
              console.log( e);
              this.isLoading.set(false);
            }
          })
        }
      }
    })
  }
}
