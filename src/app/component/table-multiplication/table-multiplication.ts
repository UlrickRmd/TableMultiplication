import { Component, input } from '@angular/core'; // (1) Ajouter input en import.
@Component({
  selector: 'app-table-multiplication',
  imports: [],
  templateUrl: './table-multiplication.html',
  styleUrl: './table-multiplication.css',
})
export class TableMultiplication {
  readonly n = input<number>(2); // (2) Exploiter la fonction input pour affecter la valeur à n.
}