import { Routes } from '@angular/router';
import { PageHome } from './page-home/page-home';
import { PageTableMult } from './page-table-mult/page-table-mult';
import { PageDesTablesMult } from './page-des-tables-mult/page-des-tables-mult';

export const routes: Routes = [
  { path: '', component: PageHome },
  { path: 'table-multiplication', component: PageTableMult },
  { path: 'tables-des-multiplications', component: PageDesTablesMult },
];
