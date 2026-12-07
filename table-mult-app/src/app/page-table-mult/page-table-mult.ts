import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableMultiplication } from '../component/table-multiplication/table-multiplication';

@Component({
  selector: 'app-page-table-mult',
  imports: [TableMultiplication, FormsModule],
  templateUrl: './page-table-mult.html',
  styleUrl: './page-table-mult.css',
})
export class PageTableMult {
  protected readonly n = signal<number>(2);
}
