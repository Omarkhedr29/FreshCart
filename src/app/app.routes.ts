import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { isloginGuard } from './core/guard/islogin-guard';
import { isnotloginGuard } from './core/guard/isnotlogin-guard';


export const routes: Routes = [
    {path:"" , component:MainLayoutComponent , children:[
        {path:"" , redirectTo:"home" , pathMatch:"full" },
        {path:"login" , loadComponent:()=>import("./features/component/login/login.component").then(m=>m.LoginComponent) , title:"Login" , canActivate:[isnotloginGuard] },
        {path:"signup" , loadComponent:()=>import("./features/component/signup/signup.component").then(m=>m.SignupComponent) , title:"Sign up" , canActivate:[isnotloginGuard]},
        {path:"forgetpassword" , loadComponent:()=>import("./features/component/forgot-password/forgot-password.component").then(m=>m.ForgotPasswordComponent) , title:"Forgot Password" , canActivate:[isnotloginGuard] },

        {path:"home" , loadComponent:()=>import("./features/component/home/home.component").then(m=>m.HomeComponent) , title:"Home" },

        {path:"categories" , loadComponent:()=>import("./features/component/categories/categories.component").then(m=>m.CategoriesComponent) , title:"Categories" },
        {path:"categories/:categoryId" , loadComponent:()=>import("./features/component/sub-categories/sub-categories.component").then(m=>m.SubCategoriesComponent) , title:"Subcategories" },
        {path:"brands" , loadComponent:()=>import("./features/component/brands/brands.component").then(m=>m.BrandsComponent)  , title:"Brands" },
        
        {path:"products" , loadComponent:()=>import("./features/component/products/products.component").then(m=>m.ProductsComponent) , title:"Products" },
        {path:"products/:productId" , loadComponent:()=>import("./features/component/product-details/product-details.component").then(m=>m.ProductDetailsComponent) , title:"Product Details" },
        {path:"search" , loadComponent:()=>import("./features/component/search/search.component").then(m=>m.SearchComponent) , title:"Search" },
        
        {path:"wishlist" , loadComponent:()=>import("./features/component/wish-list/wish-list.component").then(m=>m.WishListComponent) , title:"Wish List" },
        {path:"cart" , loadComponent:()=>import("./features/component/cart/cart.component").then(m=>m.CartComponent) , title:"Cart" },
        {path:"orders" , loadComponent:()=>import("./features/component/orders/orders.component").then(m=>m.OrdersComponent) , title:"Oders" },
        {path:"checkout" , loadComponent:()=>import("./features/component/checkout/checkout.component").then(m=>m.CheckoutComponent) , title:"Check Out" },
        
        {path:"contact" , loadComponent:()=>import("./features/component/contact/contact.component").then(m=>m.ContactComponent) , title:"Contact Us" },
        {path:"privacy" , loadComponent:()=>import("./features/component/privacy/privacy.component").then(m=>m.PrivacyComponent) , title:"Privacy Policy" },
        {path:"terms" , loadComponent:()=>import("./features/component/terms/terms.component").then(m=>m.TermsComponent) , title:"Terms" },

        {path:"profile" , redirectTo:"profile/addresses" , pathMatch:"full" },
        {path:"profile/addresses" , loadComponent:()=>import("./features/component/profile-addresses/profile-addresses.component").then(m=>m.ProfileAddressesComponent) , title:"Profile Addresses" },
        {path:"profile/settings" , loadComponent:()=>import("./features/component/profile-setting/profile-setting.component").then(m=>m.ProfileSettingComponent) , title:"Profile Setting" },

        {path:"**" , loadComponent:()=>import("./shared/component/not-found/not-found.component").then(m=>m.NotFoundComponent) }
    ]}
];
