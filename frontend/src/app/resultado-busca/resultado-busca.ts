import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { mensagemErro } from '../api';
import { Produto } from '../model/produto';
import { ProdutoService } from '../service/produto.service';
import { CestaService } from '../service/cesta.service';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-resultado-busca',
  styleUrl: './resultado-busca.css',
  templateUrl: './resultado-busca.html',
})
export class ResultadoBusca {
  termo = signal('');
  lista = signal<Produto[]>([]);
  carregando = signal(true);
  erro = signal('');

  constructor(
    private route: ActivatedRoute,
    private produtoService: ProdutoService,
    private cesta: CestaService,
    private router: Router,
  ) {
    // Escuta o termo da URL (busca?q=...), assim uma nova busca na mesma página também atualiza
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.pesquisar(params.get('q') || '');
    });
  }

  private pesquisar(termo: string) {
    this.termo.set(termo);
    this.erro.set('');
    if (termo.trim() === '') {
      this.lista.set([]);
      this.carregando.set(false);
      return;
    }
    this.carregando.set(true);
    this.produtoService.pesquisar(termo).subscribe({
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
