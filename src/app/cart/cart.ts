import { Component, OnInit, inject } from '@angular/core';
import { Api } from '../api';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit{
  cart:any[] = []
  api = inject(Api)

  ngOnInit(): void {
  }

}
