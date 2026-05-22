import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BrandsService {
    http = inject(HttpClient);


  getAllBrands(){
    return this.http.get('https://ecommerce.routemisr.com/api/v1/brands')
  }
  getSpecificBrand(brandId:string){
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/brands/${brandId}`)  
  }
}
