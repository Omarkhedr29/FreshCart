import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IProductFilter } from '../../core/model/data';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
    http = inject(HttpClient);



  getAllProducts(filter?:IProductFilter){
    let params = new HttpParams();
    if(filter){
      Object.entries(filter).forEach(([key, value]) => {
        if (value) {params = params.append(key, value.toString());}});
    }
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/products?${params}`);
    // limit=2&sort=-price&fields=title,price&price[gte]=100&page=2&keyword=new&&price[lte]=13&category[in]=6439d58a0049ad0b52b9003f
  }
  getSpecificProduct(id:string){
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
  }
}
