import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { ProductInterface, FbResponse } from '../interfaces/model-interface';
import { environment } from '../../environments/environments';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  type: string = "Phone"
  cartProducts: (ProductInterface & {id: string})[] = []

  constructor(private http: HttpClient) {}

  create(product: ProductInterface) {
    return this.http.post<FbResponse>(`${environment.fbdbUrl}products.json`, product)
    .pipe(map((res: FbResponse) => {
      return {
        ...product,
        id: res.name,
        date: new Date(product.date)
      }
    }))
  }

  getAll() {
    return this.http.get<Record<string, any> | null>(`${environment.fbdbUrl}products.json`)
    .pipe(
      map((res) => {
        if (!res) {
          return [] as Array<ProductInterface & { id: string }>
        }
        return Object.keys(res).map((key) => ({
          ...res[key],
          id: key,
          date: new Date(res[key].date)
        })) as Array<ProductInterface & { id: string }>
      })
    )
  }

  getById(id: string) {
    return this.http.get<ProductInterface | null>(`${environment.fbdbUrl}products/${id}.json`)
    .pipe(
      map((res) => {
        if (!res) {
          return null as (ProductInterface & { id: string }) | null
        }
        return {
          ...res,
          id,
          date: new Date(res.date as any)
        } as ProductInterface & { id: string }
      })
    )
  }

  remove(id: string) {
    return this.http.delete<ProductInterface | null & {id: string}>(`${environment.fbdbUrl}products/${id}.json`)
  }

  update(product: ProductInterface & {id: string}) { 
    return this.http.patch<ProductInterface | null & {id: string}>(`${environment.fbdbUrl}products/${product.id}.json`, product )
  }

  setType(type: string) {
    this.type = type
  }

  addProduct(product: ProductInterface & {id: string}) {
    this.cartProducts.push(product)
  }
}
