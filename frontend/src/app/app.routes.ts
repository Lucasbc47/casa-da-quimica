import { Routes } from '@angular/router';


import { Cadastro } from './pages/cadastro/cadastro';
import { Cesta } from './pages/cesta/cesta';
import { Detalhe } from './pages/detalhe/detalhe';
import { Login } from './pages/login/login';
import { Pedido } from './pages/pedido/pedido';
import { Pedidos } from './pages/pedidos/pedidos';
import { Busca } from './pages/busca/busca';
import { Vitrine } from './pages/vitrine/vitrine';

export const routes: Routes = [
  { path: '', component: Vitrine },
  { path: 'vitrine', component: Vitrine },
  { path: 'detalhe/:codigo', component: Detalhe },
  { path: 'busca', component: Busca },
  { path: 'cesta', component: Cesta },
  { path: 'pedido/:codigo', component: Pedido },
  { path: 'pedidos', component: Pedidos },
  { path: 'login', component: Login },
  { path: 'cadastro', component: Cadastro },
  { path: '**', redirectTo: '' },
];
