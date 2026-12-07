import { Component, input } from '@angular/core';

@Component({
  selector: 'app-table-multiplication',
  imports: [],
  templateUrl: './table-multiplication.html',
  styleUrl: './table-multiplication.css',
})
export class TableMultiplication {
  readonly n = input<number>(2);
}
