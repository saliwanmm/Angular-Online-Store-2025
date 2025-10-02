import { Pipe, PipeTransform } from '@angular/core';
import { ProductInterface } from '../interfaces/model-interface';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(products: (ProductInterface & {id: string})[], productName: string = ""): (ProductInterface & {id: string})[] {
    if (!productName.trim()) {
      return products
    }

    return products.filter(product => {
      return (product.title ?? "").toLowerCase().includes(productName.toLowerCase());
    });
  }

}
