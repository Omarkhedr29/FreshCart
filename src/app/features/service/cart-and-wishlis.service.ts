import { HttpClient } from '@angular/common/http';
import { effect, inject, Injectable, signal } from '@angular/core';
import { AuthService } from '../../core/service/auth.service';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartAndWishlisService {
  private http = inject(HttpClient);
  private authS = inject(AuthService);
  cartNumber = signal<number>(0);
  wishlistNumber = signal<number>(0);
  wishlistProducts = signal<any[]>([]);

  constructor() {
    effect(() => {
      const token = this.authS.token();
      if (token) {
        this.getLoggedUserWishlist().subscribe();
        this.getLoggedUserCart().subscribe();
      }
    });
  }


  AddProductToCart(Id:string){
    return this.http.post('https://ecommerce.routemisr.com/api/v2/cart',{productId:Id},{headers:{'token':this.authS.token()}}).
      pipe(tap((res: any) => {
        if (res.status === 'success')
          this.cartNumber.set(res.numOfCartItems);
        })
      );
  }
  getLoggedUserCart(){
    return this.http.get('https://ecommerce.routemisr.com/api/v2/cart',{headers:{'token':this.authS.token()}}).
    pipe(tap((response: any) => {
      if (response.status === 'success') {
        this.cartNumber.set(response.numOfCartItems);
      }
    }));
  }
  updateCartProductQuantity(productId : string , count : number){
    return this.http.put(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`,{"count": count},{headers:{'token':this.authS.token()}})
  }
  removeProductFromCart(productId : string){
    return this.http.delete(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`,{headers:{'token':this.authS.token()}}).
      pipe(tap((response: any) => {
        if (response.status === 'success') {
          this.cartNumber.set(response.numOfCartItems);
        }
      }));
  }
  clearUserCart(){
    return this.http.delete(`https://ecommerce.routemisr.com/api/v2/cart`,{headers:{'token':this.authS.token()}}).
      pipe(tap((response: any) => {
        if (response.status === 'success') {
          this.cartNumber.set(response.numOfCartItems);
        }
      }));
  }





  // wishList
  addProductToWishlist(productId : string){
    return this.http.post('https://ecommerce.routemisr.com/api/v1/wishlist',{productId:productId},{headers:{'token':this.authS.token()}}).
      pipe(tap((response: any) => {
        if (response.status === 'success') {
          this.wishlistNumber.set(response.data.length);
          this.wishlistProducts.set(response.data);
        }
      }));
  }
  removeProductFromWishlist(productId : string){
    return this.http.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,{headers:{'token':this.authS.token()}}).
      pipe(tap((response: any) => {
        if (response.status === 'success') {
          this.wishlistNumber.set(response.data.length);
          this.wishlistProducts.set(response.data);
        }
      }));
    }
  getLoggedUserWishlist(){
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/wishlist`,{headers:{'token':this.authS.token()}}).
    pipe(tap((res: any) => {
      if (res.status === 'success') {
        this.wishlistNumber.set(res.count);
        this.wishlistProducts.set(res.data);
      }
    }));
  }
}
