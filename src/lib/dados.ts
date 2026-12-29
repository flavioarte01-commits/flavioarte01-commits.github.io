/** Reúne plano + conteúdo publicado num objeto só, embutido nas páginas para os scripts do navegador. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { INICIO_PADRAO, modulos, montarSemanas, sequencia } from './cronograma';

export const minutosDeLeitura = (a: CollectionEntry<'aulas'>) => {
  // Conta também o texto dentro dos componentes visuais; tira nomes de tags, atributos e chaves.
  const palavras = (a.body ?? '')
    .replace(/<\/?\w+|\w+=|"\w+":|\b(titulo|texto|notas|itens|passos|colunas|destaque):/g, ' ')
    .split(/\s+/)
    .filter((p) => /[a-zà-ú0-9]/i.test(p)).length;
  const quiz = a.data.quiz.length; // ~1 min por pergunta, com as explicações
  const exercicio = Number((a.body ?? '').match(/<FacaAgora[^>]*?tempo=\{?"(\d+)/)?.[1] ?? 5);
  return Math.round(palavras / 180 + quiz + exercicio);
};

export async function carregar() {
  const aulas = await getCollection('aulas');
  const conceitos = await getCollection('conceitos');
  const desafios = await getCollection('desafios');
  const porId = new Map(aulas.map((a) => [`${a.data.modulo}.${a.data.ordem}`, a]));

  const aulasInfo = sequencia.map((p) => {
    const a = porId.get(p.id);
    return {
      id: p.id,
      modulo: p.modulo,
      titulo: a?.data.titulo ?? p.titulo,
      objetivo: a?.data.objetivo ?? p.objetivo,
      publicada: Boolean(a),
      url: a ? `/aula/${a.id}/` : null,
      conceitos: a?.data.conceitos.map((c) => c.id) ?? [],
      minutos: a ? minutosDeLeitura(a) : null,
    };
  });

  const modulosInfo = modulos.map((m) => ({
    numero: m.numero,
    nome: m.nome,
    desafio: m.desafio,
    desafioPublicado: desafios.some((d) => d.data.modulo === m.numero),
    aulas: aulasInfo.filter((a) => a.modulo === m.numero).map((a) => a.id),
  }));

  return {
    inicio: INICIO_PADRAO,
    semanas: montarSemanas(),
    aulas: aulasInfo,
    modulos: modulosInfo,
    conceitos: Object.fromEntries(
      conceitos.map((c) => [c.id, { titulo: c.data.titulo, ingles: c.data.ingles, resumo: c.data.resumo, pergunta: c.data.pergunta ?? `O que é ${c.data.titulo}?` }]),
    ),
    entradas: { aulas, conceitos, desafios },
  };
}

export type Dados = Omit<Awaited<ReturnType<typeof carregar>>, 'entradas'>;

/** Versão serializável (sem as entradas completas) para o navegador. */
export const paraCliente = ({ entradas, ...resto }: Awaited<ReturnType<typeof carregar>>): Dados => resto;
