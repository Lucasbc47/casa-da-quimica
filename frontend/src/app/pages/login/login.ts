import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { mensagemErro } from '../../shared/api';
import { ClienteService } from '../../service/cliente.service';
import { Reenvio } from '../../components/reenvio/reenvio';

@Component({
  imports: [CommonModule, FormsModule, RouterLink, Reenvio],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  email = '';
  senha = '';
  enviando = signal(false);
  erro = signal('');
  // Veio da cesta? Depois do login volta para lá
  voltarPara: string;

  constructor(
    public clienteService: ClienteService,
    private router: Router,
    route: ActivatedRoute,
  ) {
    this.voltarPara = route.snapshot.queryParamMap.get('voltar') || '';
  }

  entrar(f: NgForm) {
    if (f.invalid) {
      return;
    }
    this.erro.set('');
    this.enviando.set(true);
    this.clienteService.login(this.email, this.senha).subscribe({
      next: () => {
        this.enviando.set(false);
        this.router.navigate([this.voltarPara === 'cesta' ? '/cesta' : '/pedidos']);
      },
      error: (err: HttpErrorResponse) => {
        this.erro.set(mensagemErro(err, 'Não foi possível entrar.'));
        this.enviando.set(false);
      },
    });
  }

  sair() {
    this.clienteService.sair();
  }
}
