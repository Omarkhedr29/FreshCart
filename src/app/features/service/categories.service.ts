import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  http = inject(HttpClient);


  getAllCategories(){
    return this.http.get('https://ecommerce.routemisr.com/api/v1/categories')
  }
  getSpecificCategory(id:string){
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
  }
  getAllSubCategories(){
    return this.http.get('https://ecommerce.routemisr.com/api/v1/subcategories')
  }
  getAllSubCategoriesOnCategory(id:string){
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`)
  }
  getSpecificSubCategory(id:string){
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/subcategories/${id}`)
  }
}
