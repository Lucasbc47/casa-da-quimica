import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { mensagemErro } from '../../shared/api';
import { ItemPedido } from '../../model/item-pedido';
import { Pedido } from '../../model/pedido';
import { CestaService } from '../../service/cesta.service';
import { ClienteService } from '../../service/cliente.service';
import { PedidoService } from '../../service/pedido.service';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-cesta',
  styleUrl: './cesta.css',
  templateUrl: './cesta.html',
})
export class Cesta {
  entrega = '';
  obs = '';
  enviando = signal(false);
  erro = signal('');

  constructor(
    public cesta: CestaService,
    public clienteService: ClienteService,
    private pedidoService: PedidoService,
    private router: Router,
  ) {
    // Sugere o endereço do cadastro como endereço de entrega
    this.entrega = this.clienteService.logado()?.logradouro || '';
  }

  limpar() {
    if (confirm('Deseja mesmo limpar a cesta?')) {
      this.cesta.limpar();
    }
  }

  finalizar() {
    const cliente = this.clienteService.logado();
    if (!cliente) {
      this.router.navigate(['/login'], { queryParams: { voltar: 'cesta' } });
      return;
    }
    if (this.entrega.trim() === '') {
      this.erro.set('Informe o endereço de entrega.');
      return;
    }

    const pedido = new Pedido();
    pedido.codigoCliente = cliente.codigo;
    pedido.entrega = this.entrega;
    pedido.obs = this.obs;
    // O backend calcula preço e total com os valores do banco
    pedido.itens = this.cesta.itens.map((item) => {
      const itm = new ItemPedido();
      itm.codigoProduto = item.produto.codigo;
      itm.quantidade = item.quantidade;
      return itm;
    });

    this.erro.set('');
    this.enviando.set(true);
    this.pedidoService.gravar(pedido).subscribe({
      next: (salvo) => {
        this.cesta.limpar();
        this.enviando.set(false);
        this.router.navigate(['/pedido', salvo.codigoPedido]);
      },
      error: (err: HttpErrorResponse) => {
        this.erro.set(mensagemErro(err, 'Não foi possível finalizar o pedido.'));
        this.enviando.set(false);
      },
    });
  }
}
