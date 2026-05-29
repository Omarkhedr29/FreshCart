import { Component, ElementRef, WritableSignal, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../../core/service/auth.service';
import { ToastrService } from 'ngx-toastr';
import { CartAndWishlisService } from '../../service/cart-and-wishlis.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  showPassword : WritableSignal<boolean> = signal(false) ;
  fb = inject(FormBuilder)
  authS = inject(AuthService)
  toastr = inject(ToastrService);
  routerS = inject(Router);
  keepMe = viewChild<ElementRef<HTMLInputElement>>("keepIn")
  isLoading : WritableSignal<boolean> = signal(false)
  cart_wish = inject(CartAndWishlisService);



  loginForm : FormGroup = this.fb.group({
    email:[null , [Validators.required,Validators.email]],
    password:[null , [Validators.required,Validators.pattern(/^.{8,}$/)]]
  })


  signin(){
    this.loginForm.markAllAsTouched()
    const keepMeChecked = this.keepMe()?.nativeElement.checked || false;
    if(this.loginForm.valid){
      this.isLoading.set(true);
      this.authS.signin(this.loginForm.value).subscribe({
        next:(n)=>{
          this.isLoading.set(false);
          if(n.message == "success"){
            this.authS.setToken(n.token ,keepMeChecked);
            this.toastr.success("","login successfully");
            this.cart_wish.syncGuestCart()
            this.cart_wish.syncGuestWishlist()
          }
        },
        error:(e)=>{
          this.isLoading.set(false);
          this.toastr.error("",e.error.message);console.log(e)}
      })
    }
  }

}
