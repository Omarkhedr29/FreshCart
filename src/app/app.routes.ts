import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { LoginComponent } from './features/component/login/login.component';
import { SignupComponent } from './features/component/signup/signup.component';
import { ForgotPasswordComponent } from './features/component/forgot-password/forgot-password.component';
import { NotFoundComponent } from './shared/component/not-found/not-found.component';
import { HomeComponent } from './features/component/home/home.component';
import { ContactComponent } from './features/component/contact/contact.component';
import { WishListComponent } from './features/component/wish-list/wish-list.component';
import { CartComponent } from './features/component/cart/cart.component';
import { BrandsComponent } from './features/component/brands/brands.component';
import { ProductsComponent } from './features/component/products/products.component';
import { CategoriesComponent } from './features/component/categories/categories.component';
import { PrivacyComponent } from './features/component/privacy/privacy.component';
import { TermsComponent } from './features/component/terms/terms.component';
import { SubCategoriesComponent } from './features/component/sub-categories/sub-categories.component';
import { ProfileAddressesComponent } from './features/component/profile-addresses/profile-addresses.component';
import { ProductDetailsComponent } from './features/component/product-details/product-details.component';
import { ProfileSettingComponent } from './features/component/profile-setting/profile-setting.component';
import { OrdersComponent } from './features/component/orders/orders.component';
import { SearchComponent } from './features/component/search/search.component';

export const routes: Routes = [
    {path:"" , component:MainLayoutComponent , children:[
        {path:"" , redirectTo:"home" , pathMatch:"full" },
        {path:"login" , component:LoginComponent , title:"Login" },
        {path:"signup" , component:SignupComponent , title:"Sign up" },
        {path:"forgetpassword" , component:ForgotPasswordComponent , title:"Forgot Password" },

        {path:"home" , component:HomeComponent , title:"Home" },

        {path:"categories" , component:CategoriesComponent , title:"Categories" },
        {path:"categories/:categoryId" , component:SubCategoriesComponent , title:"Subcategories" },
        {path:"brands" , component:BrandsComponent , title:"Brands" },
        
        {path:"products" , component:ProductsComponent , title:"Products" },
        {path:"products/:productId" , component:ProductDetailsComponent , title:"Product Details" },
        {path:"search" , component:SearchComponent , title:"Search" },
        
        {path:"wishlist" , component:WishListComponent , title:"Wish List" },
        {path:"cart" , component:CartComponent , title:"Cart" },
        {path:"orders" , component:OrdersComponent , title:"Oders" },
        
        {path:"contact" , component:ContactComponent , title:"Contact Us" },
        {path:"privacy" , component:PrivacyComponent , title:"Privacy Policy" },
        {path:"terms" , component:TermsComponent , title:"Terms" },

        {path:"profile" , redirectTo:"profile/addresses" , pathMatch:"full" },
        {path:"profile/addresses" , component:ProfileAddressesComponent , title:"Profile Addresses" },
        {path:"profile/settings" , component:ProfileSettingComponent , title:"Profile Setting" },

        {path:"**" , component:NotFoundComponent }
    ]}
];
