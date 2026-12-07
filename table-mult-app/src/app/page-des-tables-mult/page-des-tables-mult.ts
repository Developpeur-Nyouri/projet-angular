import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableMultiplication } from '../component/table-multiplication/table-multiplication';

@Component({
  selector: 'app-page-des-tables-mult',
  imports: [TableMultiplication, FormsModule],
  templateUrl: './page-des-tables-mult.html',
  styleUrl: './page-des-tables-mult.css',
})
export class PageDesTablesMult {
  protected readonly tableCount = signal<number>(10);
  protected readonly tables = computed(() => {
    const count = Number.isFinite(this.tableCount())
      ? Math.max(0, Math.floor(this.tableCount()))
      : 0;
    return Array.from({ length: count }, (_, index) => index + 1);
  });
}
