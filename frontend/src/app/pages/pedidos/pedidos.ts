import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { mensagemErro } from '../../shared/api';
import { Pedido } from '../../model/pedido';
import { ClienteService } from '../../service/cliente.service';
import { PedidoService } from '../../service/pedido.service';

// Lista os pedidos do cliente logado
@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-pedidos',
  styleUrl: './pedidos.css',
  templateUrl: './pedidos.html',
})
export class Pedidos implements OnInit {
  lista = signal<Pedido[]>([]);
  carregando = signal(true);
  erro = signal('');

  constructor(
    public clienteService: ClienteService,
    private pedidoService: PedidoService,
    private router: Router,
  ) {}

  ngOnInit() {
    const cliente = this.clienteService.logado();
    if (!cliente) {
      this.router.navigate(['/login']);
      return;
    }
    this.pedidoService.listarPorCliente(cliente.codigo).subscribe({
      next: (pedidos) => {
        this.lista.set(pedidos);
        this.carregando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.erro.set(mensagemErro(err));
        this.carregando.set(false);
      },
    });
  }

  quantidadeItens(pedido: Pedido): number {
    return pedido.itens.reduce((soma, itm) => soma + itm.quantidade, 0);
  }
}
