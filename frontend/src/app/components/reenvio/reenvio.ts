import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { mensagemErro } from '../../shared/api';
import { ClienteService } from '../../service/cliente.service';

// Passo 1: informa o e-mail e recebe a senha temporária.
// Passo 2: troca a senha temporária por uma nova (reativa a conta).
type Etapa = 'email' | 'novaSenha' | 'concluido';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-reenvio',
  styleUrl: './reenvio.css',
  templateUrl: './reenvio.html',
})
export class Reenvio {
  email = '';
  senhaTemporaria = '';
  novaSenha = '';
  etapa = signal<Etapa>('email');
  mensagem = signal('');
  erro = signal('');
  enviando = signal(false);

  constructor(private clienteService: ClienteService) {}

  enviar(f: NgForm) {
    if (f.invalid) {
      return;
    }
    this.executar(this.clienteService.resetarSenha(this.email), 'novaSenha');
  }

  trocarSenha(f: NgForm) {
    if (f.invalid) {
      return;
    }
    this.executar(
      this.clienteService.alterarSenha(this.email, this.senhaTemporaria, this.novaSenha),
      'concluido',
    );
  }

  private executar(chamada: ReturnType<ClienteService['resetarSenha']>, proxima: Etapa) {
    this.erro.set('');
    this.enviando.set(true);
    chamada.subscribe({
      next: (msg) => {
        this.mensagem.set(msg);
        this.etapa.set(proxima);
        this.enviando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.erro.set(mensagemErro(err));
        this.enviando.set(false);
      },
    });
  }
}
