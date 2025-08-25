import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sortPipe'
})
export class SortPipePipe implements PipeTransform {

  transform(value: number[] , direction: 'asc' | 'desc'): number[] {
    let val = [...value];
    return val.sort((a, b) => direction === 'asc' ? a - b : b - a);
  }

}
