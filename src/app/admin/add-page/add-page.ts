import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { QuillModule } from 'ngx-quill';

import { ProductService } from '../../shared/product-service';

@Component({
  selector: 'app-add-page',
  imports: [ReactiveFormsModule, CommonModule, QuillModule],
  templateUrl: './add-page.html',
  styleUrl: './add-page.scss'
})
export class AddPage implements OnInit {
  productForm!: FormGroup;
  submitted = false;

  private router = inject(Router);
  constructor(
    private productService: ProductService,
  ) {}

  ngOnInit(): void {
    this.productForm = new FormGroup({
      info: new FormControl(null, ),
      photo: new FormControl(null, ),
      price: new FormControl(null, Validators.required),
      title: new FormControl(null, Validators.required),
      type: new FormControl(null, Validators.required),
    })
  }

  onSubmit() {
    if (this.productForm.invalid) {
      return
    }

    this.submitted = true

    const product = {
      type: this.productForm.value.type,
      title: this.productForm.value.title,
      photo: this.productForm.value.photo,
      info: this.productForm.value.info,
      price: Number(this.productForm.value.price),
      date: new Date(),
    }

    this.productService.create(product).subscribe(res => {
      this.productForm.reset()
      this.submitted = false
      this.router.navigate(["/"])
    })
  }
}
