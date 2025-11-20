import { Component, inject, OnInit } from '@angular/core';
import { Api } from '../api';

@Component({
  selector: 'app-shop',
  standalone: false,
  templateUrl: './shop.html',
  styleUrl: './shop.css'
})
export class Shop implements OnInit{
  api = inject(Api)
  products:any

  ngOnInit(): void {
    this.api.getProducts().subscribe({
      next: (response:any)=>{
        this.products = response
        console.log(this.products);

      },
      error: (error:any)=>{
        console.log(error);
      },
    })
}
}
