import { Routes } from '@angular/router';
import { PageDesTablesMult } from './page-des-tables-mult/page-des-tables-mult';
import { PageTableMult } from './page-table-mult/page-table-mult'; // (1) Import du composant.
export const routes: Routes = [
{path: 'table-multiplication', component: PageTableMult},
{
  path: 'tables-des-multiplications',
  component: PageDesTablesMult
}, // (2) Route à rajouter pour accéder au composant.
];
