import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const fonte = z.object({ titulo: z.string(), url: z.url().optional() });

const alternativa = z.object({
  texto: z.string(),
  correta: z.boolean().default(false),
  explicacao: z.string(),
});

/** Uma aula = um arquivo MDX. O corpo traz as seções 1 a 5; situação, resumo e quiz vêm daqui. */
const aulas = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/aulas' }),
  schema: z.object({
    modulo: z.number().int().min(1),
    ordem: z.number().int().min(1),
    titulo: z.string(),
    objetivo: z.string(),
    situacao: z.object({ pergunta: z.string(), resposta: z.string() }),
    conceitos: z.array(reference('conceitos')).min(1),
    resumo: z.array(z.string()).length(3),
    revisao: z.string(),
    quiz: z
      .array(
        z.object({
          pergunta: z.string(),
          alternativas: z
            .array(alternativa)
            .min(2)
            .refine((a) => a.filter((x) => x.correta).length === 1, 'Cada pergunta precisa de exatamente 1 alternativa correta'),
        }),
      )
      .min(3)
      .max(5),
    fontes: z.array(fonte).default([]),
  }),
});

/** Um conceito = uma definição única. Alimenta glossário, flashcards, dicas e notas do Obsidian. */
const conceitos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/conceitos' }),
  schema: z.object({
    titulo: z.string(),
    ingles: z.string().optional(),
    resumo: z.string(),
    pergunta: z.string().optional(),
    debate: z.string().optional(),
    fontes: z.array(fonte).default([]),
  }),
});

/** Um desafio prático por módulo. O corpo traz contexto e “como um sênior resolveria”. */
const desafios = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/desafios' }),
  schema: z.object({
    modulo: z.number().int().min(1),
    titulo: z.string(),
    briefing: z.string(),
    tempo: z.string(),
    entregaveis: z.array(z.string()).min(1),
    checklist: z.array(z.string()).min(1),
  }),
});

export const collections = { aulas, conceitos, desafios };
