import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { OrderInterface } from '../../interfaces/model-interface';
import { OrderService } from '../../shared/order';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orders-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.scss'
})
export class OrdersPage implements OnInit {
  orders: (OrderInterface & {id: string})[] = []
  orderSubscription: Subscription | undefined
  removeSubscription: Subscription | undefined

  constructor(
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.orderSubscription = this.orderService.getAll().subscribe(orders => {
      this.orders = orders
    })
  }

  ngOnDestroy(): void {
    if (this.orderSubscription) {
      this.orderSubscription.unsubscribe()
    }

    if (this.removeSubscription) {
      this.removeSubscription.unsubscribe()
    }
  }

  remove(id: string) {
    this.removeSubscription = this.orderService.remove(id).subscribe( () => {
      this.orders = this.orders.filter(order => order.id !== id)
    })
  }
}
