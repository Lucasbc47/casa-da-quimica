// Formata o CPF enquanto digita: 12345678901 -> 123.456.789-01
export function formatarCpf(valor: string): string {
  const d = valor.replace(/\D/g, '').slice(0, 11);
  return d
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2');
}

// Formata o telefone enquanto digita: 11912345678 -> (11) 91234-5678
// Com 10 dígitos (fixo) fica (11) 1234-5678.
export function formatarTelefone(valor: string): string {
  const d = valor.replace(/\D/g, '').slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  const ddd = d.slice(0, 2);
  if (d.length <= 6) return `(${ddd}) ${d.slice(2)}`;
  const corte = d.length === 11 ? 7 : 6;
  return `(${ddd}) ${d.slice(2, corte)}-${d.slice(corte)}`;
}
