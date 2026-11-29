import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { Barrabusca } from './components/barrabusca/barrabusca';
import { CestaService } from './service/cesta.service';
import { ClienteService } from './service/cliente.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, Barrabusca],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor(
    public cesta: CestaService,
    public clienteService: ClienteService,
    private router: Router,
  ) {}

  sair() {
    this.clienteService.sair();
    this.router.navigate(['/vitrine']);
  }
}
