import { Component, OnInit, inject } from '@angular/core';
import { Api } from '../api';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  api = inject(Api);
  router = inject(ActivatedRoute);
  uuid: any;
  product: any;

  ngOnInit(): void {
    this.uuid = this.router.snapshot.paramMap.get('uuid');
    this.api.getProduct(this.uuid).subscribe({
      next: (response: any) => {
        this.product = response;
        this.api.resetQuantity(this.product.product_price);
      }
    });
  }

  reduce() {
    this.api.reduce(this.product.product_price);
  }

  increase() {
    this.api.increase(this.product.product_price);
  }

  addToCart() {
    const item = {
      product: this.product,
      quantity: this.api.quantity(),
      sub_total: this.api.sub_total()
    };
    this.api.addToCart(item);
  }
}
