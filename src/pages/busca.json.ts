/** Índice da busca: aulas, conceitos e desafios em texto puro. */
import { carregar } from '../lib/dados';
import exemplos from '../data/exemplos.json';

const limpar = (s: string) =>
  s
    .replace(/^import .*$/gm, '')
    .replace(/<\/?Termo[^>]*>/g, '')
    .replace(/\b(id|estado|tela|formato|tipo|marca|estilo|cor|icone)(=|"?:\s*)("[^"]*"|\{[^}]*\})/g, ' ')
    .replace(/<\/?\w+|\/>|\b[a-zA-Z]+=(?=["{])|"\w+":/g, ' ')
    .replace(/[{}[\]<>"#*_`|]|\]\([^)]*\)/g, ' ')
    .replace(/\s+,/g, ',')
    .replace(/(\s,)+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export async function GET() {
  const d = await carregar();
  const itens = [
    ...d.entradas.aulas.map((a) => ({ tipo: 'Aula', t: `${a.data.modulo}.${a.data.ordem} ${a.data.titulo}`, u: `/aula/${a.id}/`, x: limpar([a.data.objetivo, a.body ?? '', ...a.data.resumo].join(' ')) })),
    ...d.entradas.conceitos.map((c) => ({ tipo: 'Conceito', t: c.data.titulo + (c.data.ingles && c.data.ingles !== c.data.titulo ? ` · ${c.data.ingles}` : ''), u: `/glossario/#${c.id}`, x: limpar(`${c.data.resumo} Exemplo: ${(exemplos as Record<string, string>)[c.id] ?? ''} ${c.body ?? ''}`) })),
    ...d.entradas.desafios.map((x) => ({ tipo: 'Desafio', t: x.data.titulo, u: `/desafio/${x.data.modulo}/`, x: limpar(`${x.data.briefing} ${x.data.entregaveis.join(' ')}`) })),
  ];
  return new Response(JSON.stringify(itens), { headers: { 'content-type': 'application/json' } });
}
