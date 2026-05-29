import { HttpClient } from '@angular/common/http';
import { effect, inject, Injectable, signal } from '@angular/core';
import { AuthService } from '../../core/service/auth.service';
import { delay, forkJoin, tap } from 'rxjs';
import { of } from 'rxjs';
import { IsPlatformService } from '../../core/service/is-platform.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class CartAndWishlisService {
  private http = inject(HttpClient);
  private authS = inject(AuthService);
  cartNumber = signal<number>(0);
  cartProducts = signal<any[]>([]);
  wishlistNumber = signal<number>(0);
  wishlistProducts = signal<any[]>([]);
  isP = inject(IsPlatformService)
  toastr = inject(ToastrService);
  routerS = inject(Router);

  constructor() {
    effect(() => {
      const token = this.authS.token();
      if (token) {
        this.getLoggedUserCart().subscribe();
      }
      this.getLoggedUserWishlist().subscribe();
    });
  }


  // Cart
  AddProductToCart(Id:string , newProduct?:any){
    if(this.authS.token()){
      return this.http.post('https://ecommerce.routemisr.com/api/v2/cart',{productId:Id},{headers:{'token':this.authS.token()}}).
        pipe(tap((res: any) => {
          if (res.status === 'success')
            this.cartNumber.set(res.numOfCartItems);
            this.cartProducts.set(res.data?.products || []);
          })
        );
    }else{
      if(this.isP.isBrowser()){
        let localCart = JSON.parse(localStorage.getItem('guestCart') || '{"products": [], "totalCartPrice": 0, "numOfCartItems": 0}');
        let existingItem = localCart.products.find((p: any) => p?.product?._id === Id);
        if (existingItem) {
          existingItem.count += 1;
        } else {
          localCart.products.push({ count: 1, price: newProduct?.price || 0, product: newProduct });
        }
        localCart.numOfCartItems = localCart.products.length;
        localCart.totalCartPrice = localCart.products.reduce((acc: number, item: any) => acc + (item.price * item.count), 0);

        localStorage.setItem('guestCart', JSON.stringify(localCart));

        this.cartNumber.set(localCart.numOfCartItems);
        this.cartProducts.set(localCart.products);
        return of({ status: 'success', data: localCart, numOfCartItems: localCart.numOfCartItems }).pipe(delay(0));
      }
      return of({ status: 'success', data: {products: []}, numOfCartItems: 0 }).pipe(delay(0))
    }
  }
  getLoggedUserCart() {
    if (this.authS.token()) {
      return this.http.get('https://ecommerce.routemisr.com/api/v2/cart', { headers: { 'token': this.authS.token() } }).
        pipe(tap((res: any) => {
          if (res.status === 'success') {
            this.cartNumber.set(res.numOfCartItems);
            this.cartProducts.set(res.data?.products || []);
          }
        }));
    } else {
      if(this.isP.isBrowser()){
        let localCart = JSON.parse(localStorage.getItem('guestCart') || '{"products": [], "totalCartPrice": 0, "numOfCartItems": 0}');
        this.cartNumber.set(localCart.numOfCartItems);
        this.cartProducts.set(localCart.products);
        return of({ status: 'success', data: localCart, numOfCartItems: localCart.numOfCartItems }).pipe(delay(0));
      }
      return of({ status: 'success', data: {products: []}, numOfCartItems: 0 }).pipe(delay(0));
    }
  }
  updateCartProductQuantity(productId: string, count: number) {
    if (this.authS.token()) {
      return this.http.put(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, { "count": count }, { headers: { 'token': this.authS.token() } }).
        pipe(tap((res: any) => {
          if (res.status === 'success') {
            this.getLoggedUserCart().subscribe();
          }
        }));
    } else {
      if (this.isP.isBrowser()) {
        let localCart = JSON.parse(localStorage.getItem('guestCart') || '{"products": [], "totalCartPrice": 0, "numOfCartItems": 0}');
        let existingItem = localCart.products.find((p: any) => p?.product?._id === productId || p?.product === productId);
        existingItem.count = count;
        localCart.numOfCartItems = localCart.products.length;
        localCart.totalCartPrice = localCart.products.reduce((acc: number, item: any) => acc + (item.price * item.count), 0);
        localStorage.setItem('guestCart', JSON.stringify(localCart));
        this.cartNumber.set(localCart.numOfCartItems);
        this.cartProducts.set(localCart.products);
        return of({ status: 'success', data: localCart, numOfCartItems: localCart.numOfCartItems }).pipe(delay(0));
      }
      return of({ status: 'success', data: { products: [] }, numOfCartItems: 0 }).pipe(delay(0));
    }
  }
  removeProductFromCart(productId: string) {
    if (this.authS.token()) {
      return this.http.delete(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, { headers: { 'token': this.authS.token() } }).
        pipe(tap((res: any) => {
          if (res.status === 'success') {
            this.getLoggedUserCart().subscribe();
          }
        }));
    } else {
      if (this.isP.isBrowser()) {
        let localCart = JSON.parse(localStorage.getItem('guestCart') || '{"products": [], "totalCartPrice": 0, "numOfCartItems": 0}');
        localCart.products = localCart.products.filter((p: any) => p?.product?._id !== productId && p?.product !== productId);
        localCart.numOfCartItems = localCart.products.length;
        localCart.totalCartPrice = localCart.products.reduce((acc: number, item: any) => acc + (item.price * item.count), 0);
        localStorage.setItem('guestCart', JSON.stringify(localCart));
        this.cartNumber.set(localCart.numOfCartItems);
        this.cartProducts.set(localCart.products);
        return of({ status: 'success', data: localCart, numOfCartItems: localCart.numOfCartItems }).pipe(delay(0));
      }
      return of({ status: 'success', data: { products: [] }, numOfCartItems: 0 }).pipe(delay(0));
    }
  }
  clearUserCart(){
    if (this.authS.token()) {
      return this.http.delete(`https://ecommerce.routemisr.com/api/v2/cart`,{headers:{'token':this.authS.token()}}).
        pipe(tap((response: any) => {
          if (response.status === 'success') {
            this.cartNumber.set(0);
            this.cartProducts.set([]);
          }
        }));
      
    }else{
      if (this.isP.isBrowser()) localStorage.removeItem('guestCart');
      this.cartNumber.set(0);
      this.cartProducts.set([]);
      return of({ status: 'success' }).pipe(delay(0));
    }
  }
  syncGuestCart() {
    if (this.isP.isBrowser()) {
      let localCart = JSON.parse(localStorage.getItem('guestCart') || 'null');
      if (localCart && localCart.products.length > 0) {
        const requests = localCart.products.map((item: any) => {
          return this.http.post('https://ecommerce.routemisr.com/api/v2/cart', 
            { productId: item.product._id }, 
            { headers: { 'token': this.authS.token() } }
          );
        });
        forkJoin(requests).subscribe({
          next: (res) => {
            localStorage.removeItem('guestCart');
            this.getLoggedUserCart().subscribe();
            this.toastr.info("", "Your cart items have been saved!", { timeOut: 2500 });
          },
          error: (err) => {
            console.log(err);
          }
        });
      }else{
        localStorage.removeItem('guestCart');
      }
      this.routerS.navigate(["/home"]);
    }
  }




  // wishList
  addProductToWishlist(productId: string, newProduct?: any) {
    if (this.authS.token()) {
      return this.http.post('https://ecommerce.routemisr.com/api/v1/wishlist', { productId: productId }, { headers: { 'token': this.authS.token() } }).
        pipe(tap((res: any) => {
          if (res.status === 'success') {
            this.getLoggedUserWishlist().subscribe();
          }
        }));
    } else {
      if (this.isP.isBrowser()) {
        let localWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
        let exists = localWishlist.find((p: any) => p._id === productId);
        if (!exists) {
          localWishlist.push(newProduct || { _id: productId });
          localStorage.setItem('guestWishlist', JSON.stringify(localWishlist));
        }
        this.wishlistNumber.set(localWishlist.length);
        this.wishlistProducts.set(localWishlist);
        return of({ status: 'success', data: localWishlist }).pipe(delay(0));
      }
      return of({ status: 'success', data: [] }).pipe(delay(0));
    }
  }
  removeProductFromWishlist(productId: string) {
    if (this.authS.token()) {
      return this.http.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, { headers: { 'token': this.authS.token() } }).
        pipe(tap((res: any) => {
          if (res.status === 'success') {
            this.getLoggedUserWishlist().subscribe();
          }
        }));
    } else {
      if (this.isP.isBrowser()) {
        let localWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
        localWishlist = localWishlist.filter((p: any) => p._id !== productId);
        localStorage.setItem('guestWishlist', JSON.stringify(localWishlist));
        this.wishlistNumber.set(localWishlist.length);
        this.wishlistProducts.set(localWishlist);
        return of({ status: 'success', data: localWishlist }).pipe(delay(0));
      }
      return of({ status: 'success', data: [] }).pipe(delay(0));
    }
  }
  getLoggedUserWishlist() {
    if (this.authS.token()) {
      return this.http.get(`https://ecommerce.routemisr.com/api/v1/wishlist`, { headers: { 'token': this.authS.token() } }).
        pipe(tap((res: any) => {
          if (res.status === 'success') {
            this.wishlistNumber.set(res.count);
            this.wishlistProducts.set(res.data);
          }
        }));
    } else {
      if (this.isP.isBrowser()) {
        let localWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]');
        this.wishlistNumber.set(localWishlist.length);
        this.wishlistProducts.set(localWishlist);
        return of({ status: 'success', count: localWishlist.length, data: localWishlist }).pipe(delay(0));
      }
      return of({ status: 'success', count: 0, data: [] }).pipe(delay(0));
    }
  }
  syncGuestWishlist() {
    if (this.isP.isBrowser()) {
      let localWishlist = JSON.parse(localStorage.getItem('guestWishlist') || 'null');
      if (localWishlist && localWishlist.length > 0) {
        const validProducts = localWishlist.filter((item: any) => item?._id);
        if (validProducts.length > 0) {
          const requests = validProducts.map((item: any) => {
            return this.http.post('https://ecommerce.routemisr.com/api/v1/wishlist', 
              { productId: item._id }, 
              { headers: { 'token': this.authS.token() } }
            );
          });
          forkJoin(requests).subscribe({
            next: (res) => {
              localStorage.removeItem('guestWishlist');
              this.getLoggedUserWishlist().subscribe();
            },
            error: (err) => {
              console.log(err);
            }
          });
        } else {
          localStorage.removeItem('guestWishlist');
        }
      }
    }
  }
}
