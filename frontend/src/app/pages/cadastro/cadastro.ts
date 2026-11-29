import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { mensagemErro } from '../../shared/api';
import { Cliente } from '../../model/cliente';
import { ClienteService } from '../../service/cliente.service';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-cadastro',
  styleUrl: './cadastro.css',
  templateUrl: './cadastro.html',
})
export class Cadastro {
  cliente: Cliente = new Cliente();
  confirmaSenha = '';
  enviado = signal(false);
  enviando = signal(false);
  erro = signal('');

  constructor(private clienteService: ClienteService) {}

  senhasDiferentes(): boolean {
    return this.confirmaSenha !== '' && this.confirmaSenha !== this.cliente.senha;
  }

  cadastrar(f: NgForm) {
    if (f.invalid || this.senhasDiferentes()) {
      return;
    }
    this.erro.set('');
    this.enviando.set(true);
    this.clienteService.gravar(this.cliente).subscribe({
      next: (salvo) => {
        this.cliente.nome = salvo.nome;
        this.enviado.set(true);
        this.enviando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.erro.set(mensagemErro(err, 'Não foi possível concluir o cadastro.'));
        this.enviando.set(false);
      },
    });
  }
}
