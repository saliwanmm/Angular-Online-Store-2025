import { Pipe, PipeTransform } from '@angular/core';

import { ProductInterface } from '../interfaces/model-interface';

@Pipe({
  name: 'sorting',
  standalone: true
})
export class SortingPipe implements PipeTransform {

  transform(products: (ProductInterface & {id: string})[], type: string = ""): (ProductInterface & {id: string})[] {
      return products.filter(product => {
        return product.type == type
      });
    }
}
