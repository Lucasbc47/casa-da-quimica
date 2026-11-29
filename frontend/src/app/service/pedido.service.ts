import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../shared/api';
import { Pedido } from '../model/pedido';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  constructor(private http: HttpClient) {}

  gravar(obj: Pedido): Observable<Pedido> {
    return this.http.post<Pedido>(`${API_URL}/pedido`, obj);
  }

  carregar(codigo: number): Observable<Pedido> {
    return this.http.get<Pedido>(`${API_URL}/pedido/${codigo}`);
  }

  listarPorCliente(codigoCliente: number): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(`${API_URL}/pedido/cliente/${codigoCliente}`);
  }
}
