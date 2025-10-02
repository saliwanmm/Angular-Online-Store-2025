import { Component, Input, OnInit } from '@angular/core';
import { QuillModule } from "ngx-quill";
import { RouterLink } from '@angular/router';

import { ProductInterface } from '../interfaces/model-interface';
import { ProductService } from '../shared/product-service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [QuillModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product implements OnInit {
  @Input({ required: true }) product!: ProductInterface & { id: string };

  constructor(
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    
  }

  addProduct(product: ProductInterface & {id: string}) {
    this.productService.addProduct(product)
  }
}
