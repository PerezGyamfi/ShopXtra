import { Injectable, inject, signal, effect, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Api {
  private http = inject(HttpClient);
  private api_url: string = "https://api.donzytech.org/api";

  quantity = signal<number>(1);
  sub_total = signal<number>(0);

  cart = signal<any[]>(this.loadCart());
  cartCount = computed(() => this.cart().length);
  cartTotal = computed(() => this.cart().reduce((sum, item) => sum + (item.sub_total || 0), 0));

  constructor() {
    effect(() => {
      localStorage.setItem('cartItem', JSON.stringify(this.cart()));
    });
  }

  private loadCart(): any[] {
    try {
      return JSON.parse(localStorage.getItem('cartItem') || '[]');
    } catch {
      return [];
    }
  }

  getProducts() {
    return this.http.get(`${this.api_url}/products/`);
  }

  getProduct(uuid: string) {
    return this.http.get(`${this.api_url}/products/${uuid}`);
  }

  increase(price?: number) {
    this.quantity.update(q => q + 1);
    if (price) this.sub_total.set(price * this.quantity());
  }

  reduce(price?: number) {
    this.quantity.update(q => (q > 1 ? q - 1 : q));
    if (price) this.sub_total.set(price * this.quantity());
  }

  resetQuantity(price?: number) {
    this.quantity.set(1);
    if (price) this.sub_total.set(price);
  }

  addToCart(item: any) {
    const existingIndex = this.cart().findIndex(i => i.product.uuid === item.product.uuid);
    if (existingIndex !== -1) {
      this.cart.update(cart => {
        const updated = [...cart];
        updated[existingIndex].quantity += item.quantity;
        updated[existingIndex].sub_total += item.sub_total;
        return updated;
      });
    } else {
      this.cart.update(cart => [item, ...cart]);
    }
  }

  removeFromCart(uuid: string) {
    this.cart.update(cart => cart.filter(i => i.product.uuid !== uuid));
  }

  clearCart() {
    this.cart.set([]);
  }


  signup(data:any){
    return this.http.post(`${this.api_url}/signup/`, data, {withCredentials:true})
  }

  signin(data:any){
    return this.http.post(`${this.api_url}/login/`, data, {withCredentials:true})
  }

  getProfile(){
    return this.http.get(`${this.api_url}/profile`, {withCredentials:true})
  }

  logOut(){
    return this.http.post(`${this.api_url}/logout/`, {}, {withCredentials:true})
  }


}
