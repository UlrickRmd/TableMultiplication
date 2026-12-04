import { Component, signal, computed } from '@angular/core';
import { TableMultiplication } from '../component/table-multiplication/table-multiplication';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-page-des-tables-mult',
  imports: [TableMultiplication, FormsModule],
  templateUrl: './page-des-tables-mult.html',
  styleUrl: './page-des-tables-mult.css',
})
export class PageDesTablesMult {
  protected readonly nombreTables = signal<number>(10);

  protected readonly tables = computed(() =>
    Array.from(
      { length: this.nombreTables() },
      (_, i) => i + 1
    )
  );
}