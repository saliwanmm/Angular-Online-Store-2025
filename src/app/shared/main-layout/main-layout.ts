import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';

import { ProductService } from '../product-service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss'
})
export class MainLayout implements OnInit {

  type = "Phone"

  constructor(
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
  }

  setType(type: string) {
    this.type = type

    if (this.type !== "Cart") {
      this.router.navigate(["/"], {
        queryParams: {
          type: this.type
        }
      })

      this.productService.setType(this.type)
    }
  }
}
