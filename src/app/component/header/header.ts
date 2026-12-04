import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router'; // (1) Ajout de RouterLink et RouterLinkActive
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive], // (2) Compléter le tableau avec RouterLink et RouterLinkActive
templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header { }
