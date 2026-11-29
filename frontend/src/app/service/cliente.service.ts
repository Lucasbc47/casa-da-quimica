import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../shared/api';
import { Cliente } from '../model/cliente';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  // Cliente logado (fica salvo no localStorage para sobreviver ao F5)
  readonly logado = signal<Cliente | null>(null);

  constructor(private http: HttpClient) {
    if (typeof localStorage !== 'undefined') {
      const salvo = localStorage.getItem('cliente');
      if (salvo) {
        this.logado.set(JSON.parse(salvo));
      }
    }
  }

  gravar(obj: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(`${API_URL}/cliente`, obj);
  }

  login(email: string, senha: string): Observable<Cliente> {
    return this.http
      .post<Cliente>(`${API_URL}/cliente/login`, { email, senha })
      .pipe(tap((cliente) => this.salvarSessao(cliente)));
  }

  sair() {
    this.salvarSessao(null);
  }

  resetarSenha(email: string): Observable<string> {
    return this.http.patch(`${API_URL}/cliente/resetarSenha`, { email }, { responseType: 'text' });
  }

  alterarSenha(email: string, senhaAtual: string, novaSenha: string): Observable<string> {
    return this.http.patch(
      `${API_URL}/cliente/alterarSenha`,
      { email, senhaAtual, novaSenha },
      { responseType: 'text' },
    );
  }

  private salvarSessao(cliente: Cliente | null) {
    this.logado.set(cliente);
    if (typeof localStorage !== 'undefined') {
      if (cliente) {
        localStorage.setItem('cliente', JSON.stringify(cliente));
      } else {
        localStorage.removeItem('cliente');
      }
    }
  }
}
