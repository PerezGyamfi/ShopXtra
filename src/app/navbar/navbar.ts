import { Component, OnInit, inject, effect } from '@angular/core';
import { Api } from '../api';
import { Router } from '@angular/router';
import iziToast from 'izitoast';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit{
  api = inject(Api)
  router = inject(Router)
  quantity:number = 0
  profile:any

  ngOnInit(): void {
    this.quantity = this.api.cartCount()
    this.api.getProfile().subscribe({
      next:(response:any)=>{
        this.profile = response
      },
      error:(error:any)=>{
        console.log(error);

      }
    })
  }


  logout(){
    this.api.logOut().subscribe({
      next:()=>{
      iziToast.success({
          title: 'Success',
          message: 'Logged out successfully',
      });
      this.router.navigateByUrl('/signin')
    },
    error:()=>{
      iziToast.error({
          title: 'Error',
          message: 'Something went wrong',
      });
    }
    })
  }

}
