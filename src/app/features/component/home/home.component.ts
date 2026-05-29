import { Component, inject, signal, WritableSignal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CategoriesService } from '../../service/categories.service';
import { IBrand_Category, IProduct } from '../../../core/model/data';
import { ProductCartComponent } from "../product-cart/product-cart.component";
import { ProductsService } from '../../service/products.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { initFlowbite } from 'flowbite';
import { IsPlatformService } from '../../../core/service/is-platform.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCartComponent, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  categoriesS = inject(CategoriesService);
  categories:WritableSignal<IBrand_Category[]> = signal([]);
  productS = inject(ProductsService);
  product:WritableSignal<IProduct[]> = signal([]);
  subscribe:WritableSignal<boolean> = signal(false);
  fb = inject(FormBuilder)
  isP = inject(IsPlatformService)



  ngOnInit() { 
    this.categoriesS.getAllCategories().subscribe({
      next:(n:any)=>{this.categories.set(n.data);},
      error:(e:any)=>{console.log(e);}
    })
    this.productS.getAllProducts().subscribe({
      next:(n:any)=>{this.product.set(n.data);},
      error:(e:any)=>{console.log(e);}
    })
    initFlowbite(); 
  }


  
  subscribeForm : FormGroup = this.fb.group({
    email:[null , [Validators.required,Validators.email]],
  })
  onSubscribe() {
    if(this.subscribeForm.invalid) return;
    this.subscribeForm.reset();
    setTimeout(() => {this.subscribe.set(false)}, 3000);
    this.subscribe.set(true);
  }
}
