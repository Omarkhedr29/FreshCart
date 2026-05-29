import { Component, inject, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CartAndWishlisService } from '../../service/cart-and-wishlis.service';
import { ICart, IProduct } from '../../../core/model/data';

@Component({
  selector: 'app-wish-list',
  imports: [RouterLink],
  templateUrl: './wish-list.component.html',
  styleUrl: './wish-list.component.css',
})
export class WishListComponent {
  cwS = inject(CartAndWishlisService)
  isLoading = signal(true);
  products = signal<IProduct[]>([]);
  cartProducts = signal<any>([]);
  doneAdded = signal<string | null>(null);
  currentDeleting = signal<string | null>(null);

  ngOnInit() {
    this.cwS.getLoggedUserWishlist().subscribe({
      next: (res: any) => {
        this.products.set(res.data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isLoading.set(false);
      }
    });
    this.cwS.getLoggedUserCart().subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.cartProducts.set(res.data.products);
        }
      },
      error: (err) => console.log(err)
    })
  }


  isProductInCart(productId: string): boolean {
    return this.cartProducts().some((cartItem: any) => cartItem.product._id === productId);
  }
  addToCart(productId: string , product: any) {
    this.cwS.AddProductToCart(productId , product).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.cartProducts.set(res.data.products);
          this.doneAdded.set(productId);
          setTimeout(() => this.doneAdded.set(null), 2000);
        }
      }
    });
  }
  removeFromWishlist(productId: string) {
    this.currentDeleting.set(productId);
    this.cwS.removeProductFromWishlist(productId).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.cwS.getLoggedUserWishlist().subscribe({
            next: (res: any) => {
              this.products.set(res.data);
              this.currentDeleting.set(null);
            },
            error: (err) => {
              console.log(err);
              this.currentDeleting.set(null);
            }
          });
        }
      }
    });
  }
}
