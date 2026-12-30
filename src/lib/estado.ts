/**
 * Progresso do aluno, guardado no navegador (localStorage).
 * Exporte em Ajustes para não perder ao limpar o navegador.
 */
import { dataISO, deISO, sabadoAnterior, somarDias } from './datas';

export const CHAVE = 'uiux-curso:v1';

export interface Card {
  ef: number; // fator de facilidade (SM-2), começa em 2,5
  reps: number; // acertos seguidos
  intervalo: number; // dias até a próxima revisão
  proxima: string; // aaaa-mm-dd
}

export interface Estado {
  versao: 1;
  concluidas: Record<string, string>; // "1.1" → data
  quiz: Record<string, { acertos: number; total: number; data: string; primeira?: number }>; // primeira = acertos na 1ª tentativa
  notas: Record<string, string>; // respostas do "Faça agora"
  entregas: Record<string, { feito?: boolean; link?: string }>; // trabalho feito fora do site (Figma, papel)
  checklist: Record<string, boolean>;
  cards: Record<string, Card>; // id do conceito → agenda
  dias: string[]; // dias com estudo, para a sequência
  inicio?: string; // início replanejado do cronograma
  nome?: string; // como o aluno quer ser chamado; fica só no aparelho
  ritmo?: number; // aulas por semana (3, 5 ou 6)
  pesquisas?: Record<string, 'enviada' | 'adiada'>; // pesquisas de satisfação já respondidas ou dispensadas
  boasVindas?: boolean; // já viu a apresentação
}

const vazio = (): Estado => ({ versao: 1, concluidas: {}, quiz: {}, notas: {}, entregas: {}, checklist: {}, cards: {}, dias: [] });

export function ler(): Estado {
  try {
    const bruto = localStorage.getItem(CHAVE);
    return bruto ? { ...vazio(), ...JSON.parse(bruto) } : vazio();
  } catch {
    return vazio();
  }
}

export function salvar(e: Estado) {
  localStorage.setItem(CHAVE, JSON.stringify(e));
  window.dispatchEvent(new CustomEvent('estado-mudou'));
}

export function atualizar(fn: (e: Estado) => void) {
  const e = ler();
  fn(e);
  salvar(e);
  return e;
}

export function marcarDia(e: Estado) {
  const hoje = dataISO();
  if (!e.dias.includes(hoje)) e.dias.push(hoje);
}

/** Conclui a aula e põe os conceitos dela na fila de flashcards (primeira revisão amanhã). */
export function concluirAula(id: string, conceitos: string[]) {
  let novos = 0;
  atualizar((e) => {
    // Quem ainda não tinha começado passa a contar o cronograma desta semana
    if (!e.inicio && !Object.keys(e.concluidas).length) e.inicio = sabadoAnterior(dataISO());
    e.concluidas[id] = dataISO();
    marcarDia(e);
    const amanha = somarDias(dataISO(), 1);
    for (const c of conceitos) {
      if (!e.cards[c]) {
        e.cards[c] = { ef: 2.5, reps: 0, intervalo: 0, proxima: amanha };
        novos++;
      }
    }
  });
  return novos;
}

export const reabrirAula = (id: string) => atualizar((e) => void delete e.concluidas[id]);

/**
 * SM-2 (Wozniak, 1987). Nota q de 0 a 5.
 * q < 3: recomeça a sequência sem mexer no fator. q ≥ 3: intervalo 1, 6 e depois intervalo × fator.
 */
export function agendar(c: Card, q: number, hoje = dataISO()): Card {
  if (q < 3) return { ...c, reps: 0, intervalo: 1, proxima: somarDias(hoje, 1) };
  const reps = c.reps + 1;
  const intervalo = reps === 1 ? 1 : reps === 2 ? 6 : Math.round(c.intervalo * c.ef);
  const ef = Math.max(1.3, c.ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return { ef, reps, intervalo, proxima: somarDias(hoje, intervalo) };
}

export const pendentes = (e: Estado, hoje = dataISO()) =>
  Object.entries(e.cards)
    .filter(([, c]) => c.proxima <= hoje)
    .map(([id]) => id);

/** Dias seguidos de estudo. Sexta é folga e não quebra a sequência; hoje ainda conta se você não estudou. */
export function sequenciaDeDias(dias: string[], hoje = dataISO()) {
  const feitos = new Set(dias);
  let d = feitos.has(hoje) ? hoje : somarDias(hoje, -1);
  let n = 0;
  for (let guarda = 0; guarda < 3660; guarda++) {
    if (feitos.has(d)) n++;
    else if (deISO(d).getDay() !== 5) break;
    d = somarDias(d, -1);
  }
  return n;
}
