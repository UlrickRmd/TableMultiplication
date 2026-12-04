import { Component, signal } from '@angular/core';
import { TableMultiplication } from '../component/table-multiplication/table-multiplication';
import { FormsModule } from '@angular/forms'; // (1) Import de FormsModule
@Component({
  selector: 'app-page-table-mult',
  imports: [TableMultiplication, FormsModule], // (2) Ajout de FormsModule
  templateUrl: './page-table-mult.html',
  styleUrl: './page-table-mult.css',
})
export class PageTableMult {
  protected readonly n = signal<number>(2); // (3) Ajout de la propriété n
}