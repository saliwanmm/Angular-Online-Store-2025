import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';

import { QuillModule } from 'ngx-quill';

import { ProductService } from '../../shared/product-service';
import { ProductInterface } from '../../interfaces/model-interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-edit-page',
  standalone: true,
  imports: [CommonModule, QuillModule, ReactiveFormsModule, RouterLink],
  templateUrl: './edit-page.html',
  styleUrl: './edit-page.scss'
})
export class EditPage implements OnInit {

  product!: ProductInterface & {id: string}
  productForm!: FormGroup
  submitted = false

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(
      switchMap(params => {
        return this.productService.getById(params['id'])
      })
    ).subscribe(product => {
      if (!product) {
        this.router.navigate(['/'])
        return
      }

      this.product = product
      this.productForm = new FormGroup({
        info: new FormControl(this.product.info, ),
        photo: new FormControl(this.product.photo, ),
        price: new FormControl(this.product.price, Validators.required),
        title: new FormControl(this.product.title, Validators.required),
        type: new FormControl(this.product.type, Validators.required),
      })
    })
  }

  onSubmit() {
    if (this.productForm.invalid) {
      return
    }

    this.submitted = true

    // const product = {
    //   type: this.productForm.value.type,
    //   title: this.productForm.value.title,
    //   photo: this.productForm.value.photo,
    //   info: this.productForm.value.info,
    //   price: Number(this.productForm.value.price),
    //   date: new Date(),
    // }

    this.productService.update({
      ...this.product,
      type: this.productForm.value.type,
      title: this.productForm.value.title,
      photo: this.productForm.value.photo,
      info: this.productForm.value.info,
      price: Number(this.productForm.value.price),
      date: new Date(),
    }).subscribe(res => {
      this.submitted = false
      this.router.navigate(["/admin", "dashboard"])
    })
  }
}
