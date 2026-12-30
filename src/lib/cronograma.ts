import curso from '../data/curso.json';
import { dataISO, diasEntre, sabadoAnterior, somarDias } from './datas';

export interface AulaPlano {
  id: string; // "1.1": chave estável usada no progresso
  modulo: number;
  ordem: number;
  titulo: string;
  objetivo: string;
}

export interface Semana {
  numero: number;
  modulo: number;
  tipo: 'aulas' | 'pratica';
  aulas: string[];
  titulo: string;
}

export const modulos = curso.modulos;

export const sequencia: AulaPlano[] = curso.modulos.flatMap((m) =>
  m.aulas.map((a) => ({ id: `${m.numero}.${a.ordem}`, modulo: m.numero, ordem: a.ordem, titulo: a.titulo, objetivo: a.objetivo })),
);

const praticas = curso.semanasDePratica as Record<string, string>;

/** Três aulas por semana, atravessando módulos; semanas de prática depois dos módulos marcados. */
/** Códigos das aulas de um módulo, como ficam salvos no progresso. */
export const idsDoModulo = (n: number) => sequencia.filter((a) => a.modulo === n).map((a) => a.id);

export function montarSemanas(porSemana: number = curso.aulasPorSemana): Semana[] {
  const semanas: Semana[] = [];
  let buffer: AulaPlano[] = [];
  const fechar = () => {
    if (!buffer.length) return;
    semanas.push({
      numero: semanas.length + 1,
      modulo: buffer[0].modulo,
      tipo: 'aulas',
      aulas: buffer.map((a) => a.id),
      titulo: buffer.map((a) => `${a.id} ${a.titulo}`).join(' · '),
    });
    buffer = [];
  };
  sequencia.forEach((aula, i) => {
    buffer.push(aula);
    const fimDoModulo = sequencia[i + 1]?.modulo !== aula.modulo;
    if (buffer.length === porSemana) fechar();
    if (fimDoModulo && praticas[aula.modulo]) {
      fechar();
      semanas.push({ numero: semanas.length + 1, modulo: aula.modulo, tipo: 'pratica', aulas: [], titulo: `Semana de prática: ${praticas[aula.modulo]}` });
    }
  });
  fechar();
  return semanas;
}

export const INICIO_PADRAO = curso.inicio;

export const inicioDaSemana = (inicio: string, n: number) => somarDias(inicio, (n - 1) * 7);

/** Número da semana do curso em que cai uma data (pode ser 0 ou negativo antes do início). */
export const semanaDe = (inicio: string, data = dataISO()) => Math.floor(diasEntre(inicio, data) / 7) + 1;

/** Novo início que coloca a próxima aula pendente na semana atual. */
export function replanejar(semanas: Semana[], proxima: string, hoje = dataISO()) {
  const alvo = semanas.find((s) => s.aulas.includes(proxima));
  if (!alvo) return null;
  return somarDias(sabadoAnterior(hoje), -(alvo.numero - 1) * 7);
}
