import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './navbar/navbar';
import { Signin } from './signin/signin';
import { Signup } from './signup/signup';
import { Shop } from './shop/shop';
import { ProductDetails } from './product-details/product-details';
import { Product } from './product/product';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { Cart } from './cart/cart';

@NgModule({
  declarations: [
    App,
    Navbar,
    Signin,
    Signup,
    Shop,
    ProductDetails,
    Product,
    Cart
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,

  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
