import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './component/header/header'; // (1) Ajout de l'import de Header.
import { Footer } from './component/footer/footer';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer], // (2) Ajouter la classe Header et Footer à la liste des imports.
    templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('table-mult-app');
}