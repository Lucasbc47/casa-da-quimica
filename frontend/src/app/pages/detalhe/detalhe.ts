import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { mensagemErro } from '../../shared/api';
import { Produto } from '../../model/produto';
import { ProdutoService } from '../../service/produto.service';
import { CestaService } from '../../service/cesta.service';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-detalhe',
  styleUrl: './detalhe.css',
  templateUrl: './detalhe.html',
})
export class Detalhe implements OnInit {
  produto = signal<Produto | null>(null);
  carregando = signal(true);
  erro = signal('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtoService: ProdutoService,
    private cesta: CestaService,
  ) {}

  ngOnInit() {
    const codigo = Number(this.route.snapshot.paramMap.get('codigo'));
    this.produtoService.carregar(codigo).subscribe({
      next: (produto) => {
        this.produto.set(produto);
        this.carregando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        // 404 cai no aviso "Produto não encontrado"; outros erros mostram a mensagem
        if (err.status !== 404) {
          this.erro.set(mensagemErro(err));
        }
        this.carregando.set(false);
      },
    });
  }

  comprar() {
    const produto = this.produto();
    if (produto) {
      this.cesta.adicionar(produto);
      this.router.navigate(['/cesta']);
    }
  }
}
