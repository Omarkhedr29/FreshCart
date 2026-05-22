import { Component, inject, signal, WritableSignal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { BrandsService } from '../../service/brands.service';
import { IBrand_Category } from '../../../core/model/data';

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent {
  brandsS = inject(BrandsService);
  brands:WritableSignal<IBrand_Category[]> = signal([]);
  isLoading = signal(true);


  constructor() { 
    this.brandsS.getAllBrands().subscribe({
      next:(n:any)=>{
        this.brands.set(n.data);
        this.isLoading.set(false);
      }
    })
  }
}
