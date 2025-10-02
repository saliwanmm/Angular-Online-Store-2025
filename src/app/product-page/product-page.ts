import { Component, OnInit } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { CommonModule, AsyncPipe, NgIf } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';

import { ProductInterface } from '../interfaces/model-interface';
import { ProductService } from '../shared/product-service';
import { QuillModule } from "ngx-quill";

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [CommonModule, RouterLink, QuillModule],
  templateUrl: './product-page.html',
  styleUrl: './product-page.scss'
})
export class ProductPage implements OnInit {
  product$!: Observable<(ProductInterface & { id: string }) | null>
  

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}
  
  ngOnInit(): void {
    this.product$ = this.route.params
      .pipe(
        switchMap(params => this.productService.getById(params['id']))
      )
  }

  addProduct(product: ProductInterface & {id: string}) {
    this.productService.addProduct(product)
  }

}
