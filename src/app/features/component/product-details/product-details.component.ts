import { Component, computed, ElementRef, inject, signal, viewChild, ViewChild, WritableSignal } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { IProduct } from '../../../core/model/data';
import { ProductsService } from '../../service/products.service';
import { DecimalPipe } from '@angular/common';
import { ProductCartComponent } from "../product-cart/product-cart.component";
import { CartAndWishlisService } from '../../service/cart-and-wishlis.service';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, DecimalPipe, ProductCartComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  activeRouterS = inject(ActivatedRoute)
  productS = inject(ProductsService)
  product = signal<IProduct>({} as IProduct);
  notFound = signal(false);
  quantityCount = signal(1);
  relatedProducts = signal<IProduct[]>([])
  cart_wishlistS = inject(CartAndWishlisService)
  cartLoading = signal(false)
  cartDone = signal(false)
  wishlistLoading = signal(false)

  
  
  ngOnInit(): void {
    this.activeRouterS.params.subscribe({
      next:(n:any)=>{
        this.quantityCount.set(1)
        this.productS.getSpecificProduct(n.productId).subscribe({
          next:(n:any)=>{
            this.notFound.set(false)
            this.product.set(n.data);
            this.productS.getAllProducts({category:n.data.category._id , subcategory:n.data.subcategory[0]._id , brand:n.data.brand._id , limit:9}).subscribe({
              next:(n:any)=>{
                this.relatedProducts.set(n.data);
              }
            })
          },
          error:(e:any)=>{
            this.notFound.set(true)
          }
        })
    }})
    setTimeout(() => { initFlowbite(); }, 200);
  }
  isInWishlist = computed(() => {
    return this.cart_wishlistS.wishlistProducts().some((item: any) => 
      (item._id === this.product()._id) || (item === this.product()._id)
    );
  });
  addToWishlist(id:string) {
    this.wishlistLoading.set(true)
    this.cart_wishlistS.addProductToWishlist(id).subscribe({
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
    const cartList = this.cart_wishlistS.cartProducts() || [];
    const currentCartItem = cartList.find(
      (item: any) => item.product._id === id
    );
    const existingCount = currentCartItem ? currentCartItem.count : 0;
    const finalCount = existingCount + this.quantityCount();
    this.cart_wishlistS.AddProductToCart(id , this.product()).subscribe({
      next:(n:any)=>{
        if( this.quantityCount() > 1 ){
          this.cart_wishlistS.updateCartProductQuantity(id , finalCount).subscribe({
            next:(n:any)=>{
              this.cartLoading.set(false)
              this.cartDone.set(true)
              setTimeout(() => {this.cartDone.set(false);}, 2000);
            },
            error:(e:any)=>{
              this.cartLoading.set(false)
              console.log(e);
            }
          })
        }else{
          this.cartLoading.set(false)
          this.cartDone.set(true)
          setTimeout(() => {this.cartDone.set(false);}, 2000);
        }
      },
      error:(e:any)=>{
        console.log(e);
        this.cartLoading.set(false)
      }
    })
  }
  ratingdetails = computed(() => {
    const result = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    const reviews = this.product()?.reviews || [];
    reviews.forEach((rev: any) => {
      const rating = rev.rating as keyof typeof result;
      if (result[rating] !== undefined) {
        result[rating]++;
      }
    });
    return result;
  });
  changeQuantity(amount: number): void {
    const nextValue = this.quantityCount() + amount;
    const maxAvailable = this.product().quantity;
    if (nextValue >= 1 && nextValue <= maxAvailable) {
      this.quantityCount.set(nextValue);
    }
  }
  centerImage(element: HTMLElement): void {
    element.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }
  @ViewChild('productSlider') productSlider!: ElementRef<HTMLDivElement>;
  scroll(direction: 'next' | 'prev'): void {
    const slider = this.productSlider.nativeElement;

      const scrollAmount = (slider.firstElementChild as HTMLElement).offsetWidth + 16;
      if (direction === 'next') {
        slider.scrollLeft += scrollAmount;
      } else {
        slider.scrollLeft -= scrollAmount;
      }
    
  }
}
