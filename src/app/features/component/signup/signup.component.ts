import { Component, computed, ElementRef, inject, signal, viewChild, WritableSignal } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/service/auth.service';
import { ToastrService } from 'ngx-toastr';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  isLoading: WritableSignal<boolean> = signal(false);
  fb = inject(FormBuilder);
  authS = inject(AuthService)
  toastr = inject(ToastrService);
  routerS = inject(Router)
  iAgree = viewChild<ElementRef<HTMLInputElement>>('iAgree');
  iAgreeValue = signal(true);
  accountExists = signal(false);

  signupForm: FormGroup = this.fb.group({
    name: [null, [Validators.required, Validators.pattern(/^.{2,}$/)]],
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required, Validators.pattern(/^.{8,}$/)]],
    rePassword: [null, [Validators.required, Validators.pattern(/^.{8,}$/)]],
    phone: [null, [Validators.required, Validators.pattern(/^(200|\+2)?01[0125][0-9]{8}$/)]],
  }, {
    validators: [this.rePasswordValidator]
  });
  rePasswordValidator(signupForm:AbstractControl){
    const pass = signupForm.get("password")?.value;
    const rePass = signupForm.get("rePassword")?.value;
    if(pass != rePass){
      signupForm.get("rePassword")?.setErrors({notMatch:true})
    }else{
      signupForm.get("rePassword")?.setErrors(null)
    }
  }
  signup() {
    this.signupForm.markAllAsTouched();
    const isAgree: boolean = this.iAgree()?.nativeElement.checked || false;
    this.iAgreeValue.set(isAgree);

    if (this.signupForm.valid && isAgree) {
      this.isLoading.set(true);
      this.authS.signup(this.signupForm.value).subscribe({
        next: (n) => {
          this.isLoading.set(false);
          if (n.message == 'success') {
            this.authS.setToken(n.token, true);
            this.routerS.navigate(['/home']);
          }
        },
        error: (e) => {
          this.isLoading.set(false);
          console.log(e.error.message);
          if(e.error.message == "Account Already Exists"){
            this.accountExists.set(true);  
          }
          this.toastr.error('', e.error.message);
        },
      });
    }
  }








  passwordValue = toSignal(this.signupForm.get("password")!.valueChanges, { initialValue: "" });
  passStrength = computed(() => {
    const pass = this.passwordValue();
    let strength = 0;
    if(!pass){return strength}
    if(pass.length >= 8 ) {strength = strength + 100/7;}
    if(pass.length >= 12 ) {strength = strength + 100/7;}
    if(pass.length >= 16 ) {strength = strength + 100/7;}
    if(/[A-Z]/.test(pass) ) {strength = strength + 100/7;}
    if(/[a-z]/.test(pass) ) {strength = strength + 100/7;}
    if(/[0-9]/.test(pass) ) {strength = strength + 100/7;}
    if(/[^A-Za-z0-9]/.test(pass) ) {strength = strength + 100/7;}
    return strength;
  })
  strengthColor = computed(()=>{
    if(this.passStrength() > 99)return "bg-green-500"
    if(this.passStrength() > 71)return "bg-blue-500"
    if(this.passStrength() > 42)return "bg-orange-500"
    return "bg-red-500"
  })
  strengthText = computed(()=>{
    if(this.passStrength() > 99)return "Strong"
    if(this.passStrength() > 71)return "Good"
    if(this.passStrength() > 42)return "Fair"
    return "Weak"
  })
}
