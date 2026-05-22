import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { CartAndWishlisService } from '../../service/cart-and-wishlis.service';
import { ICart } from '../../../core/model/data';
import Swal from 'sweetalert2';
import { SlicePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, SlicePipe, UpperCasePipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  routerS = inject(Router)
  cart_wishlistS = inject(CartAndWishlisService)
  cart = signal<ICart>({} as ICart)
  isLoading = signal(true)
  updatingItemId = signal<string | null>(null);

  ngOnInit(): void {
    this.isLoading.set(true)
    this.cart_wishlistS.getLoggedUserCart().subscribe({
      next:(n:any)=>{
        // this.products.set(n.data.products);
        this.cart.set(n.data);
        this.isLoading.set(false);
      },
      error:(e:any)=>{
        console.log(e);
        this.isLoading.set(false);
      }
    })
  }

  clearCart(){
    Swal.fire({
      title: 'Clear Your Cart?',
      html: `<p class="text-sm text-gray-500 mb-2 leading-relaxed">All items will be removed from your cart. This action cannot be undone.</p>`,
      iconHtml: '<div class="flex items-center justify-center h-16 w-16 rounded-full bg-red-50"><i class="fa-solid fa-cart-shopping text-red-500 text-2xl"></i></div>',
      showCancelButton: true,
      confirmButtonText: 'Yes, Clear All',
      cancelButtonText: 'Keep Shopping',
      reverseButtons: true, 
      buttonsStyling: false,
      customClass: {
        popup: 'rounded-2xl p-8 max-w-md w-full',
        title: 'text-xl font-bold text-gray-900 pt-4 pb-2 border-0',
        htmlContainer: 'm-0',
        icon: '!border-none w-auto h-auto flex justify-center', 
        actions: 'flex gap-3 w-full max-w-sm mx-auto mt-6', 
        cancelButton: 'flex-1 py-3 px-4 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors text-sm m-0 whitespace-nowrap',
        confirmButton: 'flex-1 py-3 px-4 rounded-xl font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors text-sm shadow-lg shadow-red-500/40 m-0 whitespace-nowrap',
        container: 'bg-black/45 backdrop-blur-[3px]'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Cart Cleared!',
          html: `<p class="text-sm text-gray-500 mb-2">Your cart is now empty.</p>`,
          iconHtml: '<div class="flex items-center justify-center h-16 w-16 rounded-full bg-green-50"><i class="fa-solid fa-check text-green-500 text-2xl"></i></div>',
          showCancelButton: false,
          confirmButtonText: 'Continue Shopping',
          buttonsStyling: false,
          timer: 2000,
          timerProgressBar: true,
          customClass: {
            popup: 'rounded-2xl p-8 max-w-sm w-full',
            title: 'text-xl font-bold text-gray-900 pt-4 pb-2 border-0',
            htmlContainer: 'm-0',
            icon: '!border-none w-auto h-auto flex justify-center',
            actions: 'flex justify-center w-full mt-6',
            confirmButton: 'py-3 px-6 rounded-xl font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors text-sm shadow-sm m-0',
            container: 'bg-black/45 backdrop-blur-[3px]'
          }
        }).then(() => {
          this.routerS.navigate(['/products']); 
        });
        this.cart_wishlistS.clearUserCart().subscribe({
          next:(n:any)=>{
            this.cart.set({} as ICart);
          },
          error:(e:any)=>{
            console.log(e);
          }
        })
      }
    });
  }
  removeProduct(productId: string , productTitle : string) {
    this.updatingItemId.set(productId);
    Swal.fire({
      title: 'Remove Item?',
      html: `<p class="text-sm text-gray-500 mb-2">Remove <span class="font-medium text-gray-800">${productTitle}</span> from your cart?</p>`,
      iconHtml: '<div class="flex items-center justify-center h-16 w-16 rounded-full bg-red-100"><i class="fa-regular fa-trash-can text-red-500 text-2xl"></i></div>',
      showCancelButton: true,
      confirmButtonText: 'Remove',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      customClass: {
        popup: 'rounded-2xl p-8 max-w-md w-full',
        title: 'text-xl font-bold text-gray-900 pt-4 pb-2 border-0',
        htmlContainer: 'm-0',
        icon: 'border-none! border-0 m-0 w-auto h-auto flex justify-center',
        actions: 'flex gap-3 w-full max-w-xs mx-auto mt-6',
        cancelButton: 'flex-1 py-3 px-6 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all text-sm m-0 duration-200',
        confirmButton: 'flex-1 py-3 px-6 rounded-xl font-semibold text-white bg-rose-600 hover:bg-rose-700 transition-all text-sm shadow-sm m-0 duration-200',
        container: 'bg-black/45 backdrop-blur-[3px]' 
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.cart_wishlistS.removeProductFromCart(productId).subscribe({

          next: (r:any) => {
            if (r.status === 'success') {
              this.cart.set(r.data);
            }
            this.updatingItemId.set(null);
          },
          error: (err) => {
            console.log(err);
            this.updatingItemId.set(null);
          }});
        }else{
        this.updatingItemId.set(null);
      }
    });
  }
  updateQuantity(productId: string, newCount: number) {
    if (newCount < 1) return;
    this.updatingItemId.set(productId);
    this.cart_wishlistS.updateCartProductQuantity(productId, newCount).subscribe({
      next: (r:any) => {
        if (r.status === 'success') {
          this.cart.set(r.data);
        }
        this.updatingItemId.set(null);
      },
      error: (err) => {
        console.log(err);
        this.updatingItemId.set(null);
      }
    });
  }
}
