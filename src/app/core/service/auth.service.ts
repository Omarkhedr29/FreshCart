import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { IsPlatformService } from './is-platform.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  http = inject(HttpClient);
  token = signal("");
  isP = inject(IsPlatformService)
  routerS = inject(Router)  

  constructor() {
    if(this.isP.isBrowser()){
      this.token.set(localStorage.getItem("token") ||  sessionStorage.getItem("token") || "")
    }
  }


  setToken( token:string , keepMeIn:boolean ){
    if(this.isP.isServer()) return;
    if(keepMeIn){
      localStorage.setItem("token",token);
    }else{
      sessionStorage.setItem("token",token);
    }
    this.token.set(token); 
  }
  logout(){
    if(this.isP.isServer()) return;
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    this.token.set("");
    this.routerS.navigate(['/login']);
  }


  signin(data:any):Observable<any>{
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/signin',data)
  }
  signup(data:any):Observable<any>{
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/signup',data)
  }
  forgotPassword(data:any):Observable<any>{
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords',data)
  }
  verifyResetCode(data:any):Observable<any>{
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode',data)
  }
  resetPassword(data:any):Observable<any>{
    return this.http.put('https://ecommerce.routemisr.com/api/v1/auth/resetPassword',data)
  }
  verifyToken(){
    return this.http.get('https://ecommerce.routemisr.com/api/v1/auth/verifyToken', {headers: {token: this.token()}})
  }
  getUserById(id:string):Observable<any>{
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/users?_id=${id}`)
  }
}
