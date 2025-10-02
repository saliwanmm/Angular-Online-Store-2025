import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProductService } from '../shared/product-service';
import { ProductInterface } from '../interfaces/model-interface';
import { Router } from '@angular/router';
import { OrderService } from '../shared/order';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.scss'
})
export class CartPage implements OnInit {

  cartProducts: (ProductInterface & {id: string})[] = [];
  totalPrice = 0;
  submitted = false;
  customerForm!: FormGroup;
  added = '';

  constructor(
    private productService: ProductService,
    private router: Router,
    @Inject(OrderService) private orderService: OrderService
  ) {}
  
  ngOnInit(): void {
    this.cartProducts = this.productService.cartProducts
    for (let i = 0; i < this.cartProducts.length; i++) {
      this.totalPrice += +(this.cartProducts[i].price ?? 0)
    }

    this.customerForm = new FormGroup({
      name: new FormControl(null, Validators.required),
      phone: new FormControl(null, Validators.required),
      address: new FormControl(null, Validators.required),
      payment: new FormControl("Cash")
    })
  }

  onSubmit() {
    if (this.customerForm.invalid) {
      return
    }

    this.submitted = true

    const order = {
      name: this.customerForm.value.name,
      phone: this.customerForm.value.phone,
      address: this.customerForm.value.address,
      payment: this.customerForm.value.payment,
      orders: this.cartProducts,
      price: this.totalPrice,
      date: new Date()
    }

    this.orderService.create(order).subscribe(res => {
      this.customerForm.reset()
      this.added = "Delivery is framed"
      this.submitted = false
    })
  }

  delete(product: ProductInterface & {id: string}) {
    this.totalPrice -= +(product.price ?? 0)
    this.cartProducts.splice(this.cartProducts.indexOf(product), 1)
  }
}
