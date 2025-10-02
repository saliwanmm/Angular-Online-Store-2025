import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

import { Product } from "../product/product";
import { ProductInterface } from '../interfaces/model-interface';
import { ProductService } from '../shared/product-service';
import { SortingPipe } from '../shared/sorting-pipe';


@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [CommonModule, Product, SortingPipe],
  templateUrl: './main-page.html',
  styleUrl: './main-page.scss'
})
export class MainPage implements OnInit {

  products$!: Observable<(ProductInterface & { id: string })[]>

  constructor(
    public productService: ProductService
  ) {}

  ngOnInit(): void {
    this.products$ = this.productService.getAll()
  }
}
