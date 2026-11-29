import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

// Providers comuns dos testes: rotas vazias e HttpClient falso (não chama o backend)
export const providersDeTeste = [provideRouter([]), provideHttpClient(), provideHttpClientTesting()];
