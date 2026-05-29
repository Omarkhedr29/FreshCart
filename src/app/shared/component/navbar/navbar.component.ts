import { Component, inject, signal, } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AuthService } from '../../../core/service/auth.service';
import { CartAndWishlisService } from '../../../features/service/cart-and-wishlis.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  authS = inject(AuthService);
  userName = signal("");
  userEmail = signal("");
  isLoggedIn = signal(true);
  cart_wish = inject(CartAndWishlisService);
  

  ngOnInit() { 
    this.cart_wish.getLoggedUserWishlist().subscribe();
    this.cart_wish.getLoggedUserCart().subscribe();
    if(!this.authS.token()) return;
    this.authS.verifyToken().subscribe({
      next:(n:any)=>{
        if(n.message == "verified"){  
          this.userName.set(n.decoded.name);
          this.authS.getUserById(n.decoded.id).subscribe({
            next:(res:any)=>{
              this.userEmail.set(res.users[0].email);
            }
          })
          this.isLoggedIn.set(true);
        }
      },
      error:(e:any)=>{
        // console.log(e);
        this.authS.logout();
        this.isLoggedIn.set(false);
      }
    })
  }
}
