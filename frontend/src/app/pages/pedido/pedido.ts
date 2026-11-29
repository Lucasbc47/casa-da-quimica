import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { mensagemErro } from '../../shared/api';
import { Pedido as PedidoModel } from '../../model/pedido';
import { PedidoService } from '../../service/pedido.service';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-pedido',
  styleUrl: './pedido.css',
  templateUrl: './pedido.html',
})
export class Pedido implements OnInit {
  pedido = signal<PedidoModel | null>(null);
  erro = signal('');

  constructor(
    private route: ActivatedRoute,
    private pedidoService: PedidoService,
  ) {}

  ngOnInit() {
    const codigo = Number(this.route.snapshot.paramMap.get('codigo'));
    this.pedidoService.carregar(codigo).subscribe({
      next: (pedido) => this.pedido.set(pedido),
      error: (err: HttpErrorResponse) => this.erro.set(mensagemErro(err, 'Pedido não encontrado.')),
    });
  }
}
