import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Shop } from './shop/shop';
import { Signin } from './signin/signin';
import { Signup } from './signup/signup';
import { ProductDetails } from './product-details/product-details';
import { Cart } from './cart/cart';

const routes: Routes = [
  {path:'', component:Shop},
  {path:'signin', component:Signin},
  {path: 'signup', component:Signup},
  {path:'product/:uuid', component:ProductDetails},
  {path:'cart', component:Cart}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
