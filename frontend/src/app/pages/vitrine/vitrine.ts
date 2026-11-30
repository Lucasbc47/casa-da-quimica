import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { mensagemErro } from '../../shared/api';
import { Produto } from '../../model/produto';
import { ProdutoService } from '../../service/produto.service';
import { CestaService } from '../../service/cesta.service';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-vitrine',
  styleUrl: './vitrine.css',
  templateUrl: './vitrine.html',
})
export class Vitrine {
  lista = signal<Produto[]>([]);
  carregando = signal(true);
  erro = signal('');

  constructor(
    private produtoService: ProdutoService,
    private cesta: CestaService,
    private router: Router,
  ) {
    this.produtoService.carregarVitrine().subscribe({
      next: (produtos) => {
        this.lista.set(produtos);
        this.carregando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.erro.set(mensagemErro(err));
        this.carregando.set(false);
      },
    });
  }

  comprar(produto: Produto) {
    this.cesta.adicionar(produto);
    this.router.navigate(['/cesta']);
  }
}
