import { Component, ElementRef, inject, signal, viewChild, WritableSignal } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { AuthService } from '../../../core/service/auth.service';
import { ToastrService } from 'ngx-toastr';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {
  fb = inject(FormBuilder);
  authS = inject(AuthService);
  toastr = inject(ToastrService);
  touched = signal(false);
  isLoading = signal(false);
  statue = signal(0);
  currentEmail:WritableSignal<string> = signal("");
  showPass:WritableSignal<boolean> = signal(false);
  showRePass:WritableSignal<boolean> = signal(false);




  forgotform1: FormGroup = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
  });
  forgotPass1(){
    this.touched.set(true);
    if(this.forgotform1.invalid) return;
    this.touched.set(false);
    this.isLoading.set(true);
    this.currentEmail.set(this.forgotform1.value.email);
    this.authS.forgotPassword(this.forgotform1.value).subscribe({
      next: (n) => {
        this.isLoading.set(false);
        if(n.statusMsg == "success"){
          this.toastr.success(n.message);
          this.statue.set(1);
        }
      },
      error: (e) => {
        this.isLoading.set(false);
        this.toastr.error("", e.error.message);
      }
    });
  }
  forgotform2: FormGroup = this.fb.group({
    resetCode: [null, [Validators.required, Validators.pattern(/^.{6}$/)]],
  });
  forgotPass2(){
    this.touched.set(true);
    if(this.forgotform2.invalid) return;
    this.touched.set(false);
    this.isLoading.set(true);
    this.authS.verifyResetCode(this.forgotform2.value).subscribe({
      next: (n) => {
        this.isLoading.set(false);
        if(n.status == "Success"){
          this.toastr.success("Code Verified!");
          this.statue.set(2);
        }
      },
      error: (e) => {
        this.isLoading.set(false);
        this.toastr.error("", e.error.message);
      }
    });
  }
  resendCode(){
    this.isLoading.set(true);
    this.forgotform2.reset();
    this.authS.forgotPassword({email:this.currentEmail()}).subscribe({
      next: (n) => {
        this.isLoading.set(false);
        if(n.statusMsg == "success"){
          this.toastr.success("new code sent!");
        }
      },
      error: (e) => {
        this.isLoading.set(false);
        this.toastr.error("", e.error.message);
      }
    });
  }
  forgotform3: FormGroup = this.fb.group({
    email: [null],
    newPassword: [null, [Validators.required, Validators.pattern(/^.{8,}$/)]],
    rePassword: [null, [Validators.required]],
  },{
    validators: [this.rePasswordValidator]
  });
  forgotPass3(){
    this.touched.set(true);
    if(this.forgotform3.invalid) return;
    this.forgotform3.patchValue({email:this.currentEmail()})
    this.touched.set(false);
    this.isLoading.set(true);
    this.authS.resetPassword({
      email:this.currentEmail(),
      newPassword:this.forgotform3.value.newPassword,
    }).subscribe({
      next: (n) => {
        this.isLoading.set(false);
        if(n.token){
          this.toastr.success("password reset successfully!");
          this.statue.set(3);
        }
      },
      error: (e) => {
        this.isLoading.set(false);
        this.toastr.error("", e.error.message);
      }
    });
  }
  rePasswordValidator(forgotform3:AbstractControl){
    const pass = forgotform3.get("newPassword")?.value;
    const rePass = forgotform3.get("rePassword")?.value;
    if(pass != rePass){
      forgotform3.get("rePassword")?.setErrors({notMatch:true})
    }else{
      forgotform3.get("rePassword")?.setErrors(null)
    }
  }
}
