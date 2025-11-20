import { Component, inject } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Api } from '../api';
import iziToast from 'izitoast';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  api = inject(Api)
  router = inject(Router)
  is_loading:boolean = false

  signup(formData:NgForm){
    this.is_loading = true
    this.api.signup(formData.value).subscribe({
      next:(response:any)=>{
        console.log(response);
         this.is_loading = false
         iziToast.success({
          title: 'Success',
          message: 'Authenticated successfully',
      });
      this.router.navigateByUrl('/')
      },
      error:(error:any)=>{
        console.log(error);
        this.is_loading = false
        iziToast.error({
          title: 'Error',
          message: 'Something went wrong',
      });
      }
    })
  }
}
