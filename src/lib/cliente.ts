/** Utilitários usados pelos scripts das páginas, no navegador. */
import type { Dados } from './dados';
import { INICIO_PADRAO, montarSemanas, replanejar, semanaDe } from './cronograma';
import { dataISO, sabadoAnterior } from './datas';
import type { Estado } from './estado';

export function lerDados(): Dados {
  const el = document.getElementById('dados-curso');
  if (!el?.textContent) throw new Error('Dados do curso não encontrados na página');
  return JSON.parse(el.textContent);
}

/** Quem nunca concluiu uma aula não está atrasado: o curso começa nesta semana. */
export const inicioAtual = (e: Estado) => e.inicio ?? (Object.keys(e.concluidas).length ? INICIO_PADRAO : sabadoAnterior(dataISO()));

export function proximaAula(d: Dados, e: Estado) {
  return d.aulas.find((a) => !e.concluidas[a.id]) ?? null;
}

/** Situação do aluno em relação ao cronograma. */
export function situacao(d: Dados, e: Estado, hoje = dataISO()) {
  const inicio = inicioAtual(e);
  const atual = semanaDe(inicio, hoje);
  const semanas = montarSemanas(e.ritmo ?? 3);
  const prox = proximaAula(d, e);
  const semanaDaProx = prox ? semanas.find((s) => s.aulas.includes(prox.id))?.numero ?? atual : null;
  const atraso = semanaDaProx && atual > semanaDaProx ? atual - semanaDaProx : 0;
  return {
    inicio,
    atual,
    semanas,
    semana: semanas[Math.min(Math.max(atual, 1), semanas.length) - 1],
    prox,
    atraso,
    novoInicio: prox && atraso ? replanejar(semanas, prox.id, hoje) : null,
  };
}

export const el = <T extends HTMLElement = HTMLElement>(sel: string, raiz: ParentNode = document) => raiz.querySelector<T>(sel);
export const todos = <T extends HTMLElement = HTMLElement>(sel: string, raiz: ParentNode = document) => [...raiz.querySelectorAll<T>(sel)];

export function avisar(texto: string) {
  const t = el('#toast');
  if (!t) return;
  t.textContent = texto;
  t.hidden = false;
  clearTimeout(Number(t.dataset.timer));
  t.dataset.timer = String(window.setTimeout(() => (t.hidden = true), 4000));
}

/**
 * Marca o estado de cada aula na página: elementos com data-aula-id recebem
 * data-estado = concluida | proxima | pendente; data-modulo-prog recebe a barra do módulo.
 */
export function pintarStatus(d: Dados, e: Estado) {
  const prox = proximaAula(d, e);
  todos('[data-aula-id]').forEach((x) => {
    const id = x.dataset.aulaId!;
    x.dataset.estado = e.concluidas[id] ? 'concluida' : prox?.id === id ? 'proxima' : 'pendente';
    const sr = x.querySelector('[data-estado-sr]');
    const rotulos: Record<string, string> = { concluida: ' (concluída)', proxima: ' (próxima)', pendente: '' };
    if (sr) sr.textContent = rotulos[x.dataset.estado];
  });
  todos('[data-modulo-prog]').forEach((x) => {
    const m = d.modulos.find((m) => String(m.numero) === x.dataset.moduloProg)!;
    const feitas = m.aulas.filter((a) => e.concluidas[a]).length;
    x.style.setProperty('--v', `${(feitas / m.aulas.length) * 100}%`);
    const txt = x.parentElement?.querySelector('[data-modulo-txt]');
    if (txt) txt.textContent = `${feitas} de ${m.aulas.length} aulas`;
  });
}

export const plural =(n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;
