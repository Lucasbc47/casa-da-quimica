import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../shared/api';
import { Produto } from '../model/produto';

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  constructor(private http: HttpClient) {}

  carregarVitrine(): Observable<Produto[]> {
    return this.http.get<Produto[]>(`${API_URL}/produto/vitrine`);
  }

  carregar(codigo: number): Observable<Produto> {
    return this.http.get<Produto>(`${API_URL}/produto/${codigo}`);
  }

  pesquisar(termo: string): Observable<Produto[]> {
    return this.http.get<Produto[]>(`${API_URL}/produto/busca/${encodeURIComponent(termo)}`);
  }
}
