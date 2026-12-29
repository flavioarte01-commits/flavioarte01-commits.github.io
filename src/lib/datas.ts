/** Datas sempre no formato aaaa-mm-dd, no fuso local. */
const z = (n: number) => String(n).padStart(2, '0');

export const dataISO = (d = new Date()) => `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;

export function deISO(s: string) {
  const [a, m, d] = s.split('-').map(Number);
  return new Date(a, m - 1, d);
}

export function somarDias(s: string, n: number) {
  const d = deISO(s);
  d.setDate(d.getDate() + n);
  return dataISO(d);
}

export const diasEntre = (a: string, b: string) => Math.round((deISO(b).getTime() - deISO(a).getTime()) / 86_400_000);

/** O curso usa semanas de sábado a sexta. */
export function sabadoAnterior(s: string) {
  const dia = deISO(s).getDay(); // 0 = domingo … 6 = sábado
  return somarDias(s, -((dia + 1) % 7));
}

const fmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' });
const fmtLongo = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
export const curta = (s: string) => fmt.format(deISO(s));
export const longa = (s: string) => fmtLongo.format(deISO(s));

export function relativa(s: string, hoje = dataISO()) {
  const n = diasEntre(hoje, s);
  if (n <= 0) return 'hoje';
  if (n === 1) return 'amanhã';
  if (n < 30) return `em ${n} dias`;
  const meses = Math.round(n / 30);
  return meses === 1 ? 'em 1 mês' : `em ${meses} meses`;
}
