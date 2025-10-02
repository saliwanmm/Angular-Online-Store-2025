import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

import { FbResponse, OrderInterface } from '../interfaces/model-interface';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private http: HttpClient) {}

  create(order: OrderInterface) {
    return this.http.post<FbResponse>(`${environment.fbdbUrl}orders.json`, order)
    .pipe(map((res: FbResponse) => {
      return {
        ...order,
        id: res.name,
        date: new Date(order.date)
      }
    }))
  }

  getAll() {
    return this.http.get<Record<string, any> | null>(`${environment.fbdbUrl}orders.json`)
    .pipe(
      map((res) => {
        if (!res) {
          return [] as Array<OrderInterface & { id: string }>
        }
        return Object.keys(res).map((key) => ({
          ...res[key],
          id: key,
          date: new Date(res[key].date)
        })) as Array<OrderInterface & { id: string }>
      })
    )
  }

  remove(id: string) {
    return this.http.delete<OrderInterface | null & {id: string}>(`${environment.fbdbUrl}orders/${id}.json`)
  }

}
