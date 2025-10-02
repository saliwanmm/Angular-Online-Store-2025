import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { RouterLink } from '@angular/router';

import { SearchPipe } from '../../shared/search-pipe';

import { ProductService } from '../../shared/product-service';
import { ProductInterface } from '../../interfaces/model-interface';
import { FormsModule, ɵInternalFormsSharedModule } from "@angular/forms";


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ɵInternalFormsSharedModule, FormsModule, SearchPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit, OnDestroy {

  products: (ProductInterface & {id: string})[] = []
  productSubscription: Subscription | undefined
  removeSubscription: Subscription | undefined
  productName: any

  constructor(
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.productSubscription = this.productService.getAll().subscribe(products => {
      console.log(products)
      this.products = products
    })
  }

  ngOnDestroy(): void {
    if (this.productSubscription) {
      this.productSubscription.unsubscribe()
    }

    if (this.removeSubscription) {
      this.removeSubscription.unsubscribe()
    }
  }

  remove(id: string) {
    this.removeSubscription = this.productService.remove(id).subscribe( () => {
      this.products = this.products.filter(product => product.id !== id)
    })
  }
}
