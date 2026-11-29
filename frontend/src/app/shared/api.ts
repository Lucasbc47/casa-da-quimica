import { HttpErrorResponse } from '@angular/common/http';

// Endereço do backend Spring Boot (pasta backend/ do monorepo)
export const API_URL = 'http://localhost:8081/api';

// Extrai a mensagem que o backend manda no erro (ex.: "E-mail já cadastrado")
export function mensagemErro(err: HttpErrorResponse, padrao = 'Não foi possível completar a operação.'): string {
  if (err.status === 0) {
    return 'Não foi possível falar com o servidor. O backend está rodando?';
  }
  const corpo: unknown = typeof err.error === 'string' ? safeParse(err.error) : err.error;
  if (corpo && typeof corpo === 'object' && 'message' in corpo && typeof corpo.message === 'string') {
    return corpo.message;
  }
  return padrao;
}

function safeParse(texto: string): unknown {
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}
