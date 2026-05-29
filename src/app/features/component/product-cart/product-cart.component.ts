import { Component, computed, inject, input, signal, } from '@angular/core';
import { IProduct } from '../../../core/model/data';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartAndWishlisService } from '../../service/cart-and-wishlis.service';

@Component({
  selector: 'app-product-cart',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './product-cart.component.html',
  styleUrl: './product-cart.component.css',
})
export class ProductCartComponent {
  product = input.required<IProduct>();
  cart_wishlistS = inject(CartAndWishlisService)
  cartLoading = signal(false)
  cartDone = signal(false)
  wishlistLoading = signal(false)
  
  
  
  isInWishlist = computed(() => {
    return this.cart_wishlistS.wishlistProducts().some((item: any) => 
      (item._id === this.product()._id) || (item === this.product()._id)
    );
  });
  addToWishlist(id:string) {
    this.wishlistLoading.set(true)
    this.cart_wishlistS.addProductToWishlist(id , this.product()).subscribe({
      next:(n:any)=>this.wishlistLoading.set(false),
      error:(e:any)=>this.wishlistLoading.set(false)
    })
  }
  removeFromWishlist(id: string) {
    this.wishlistLoading.set(true)
    this.cart_wishlistS.removeProductFromWishlist(id).subscribe({
      next:(n:any)=>this.wishlistLoading.set(false),
      error:(e:any)=>this.wishlistLoading.set(false)
    });
  }
  addToCart(id:string) {
    this.cartLoading.set(true)
    this.cart_wishlistS.AddProductToCart(id , this.product()).subscribe({
      next:(n:any)=>{
        console.log(n);
        this.cartLoading.set(false)
        this.cartDone.set(true)
        setTimeout(() => {this.cartDone.set(false);}, 2000);
      },
      error:(e:any)=>{
        console.log(e);
        this.cartLoading.set(false)
      }
    })
  }
}
