/**
 * As quatro pesquisas de satisfação. A chave de envio (Web3Forms) fica em envio.json.
 * `se`: a pergunta só aparece quando a resposta de outra está na lista; ['*'] vale para qualquer resposta.
 */
export interface Pergunta {
  id: string;
  texto: string;
  tipo: 'escolha' | 'varias' | 'escala' | 'nota' | 'texto' | 'curto' | 'email';
  opcoes?: string[];
  pontas?: [string, string];
  max?: number;
  obrigatoria?: boolean;
  se?: { id: string; valores: string[] };
}
export interface Pesquisa {
  id: 'plataforma' | 'inicio' | 'metade' | 'final';
  /** Módulo que libera a pesquisa quando é concluído. */
  modulo?: number;
  titulo: string;
  intro: string;
  tempo: string;
  convite?: string;
  perguntas: Pergunta[];
}

const ate7 = ['Fundamentos', 'Pesquisa com usuários', 'Definição', 'UX para produtos com IA', 'Arquitetura de informação', 'Design de interação', 'Wireframes e prototipagem'];

export const pesquisas: Pesquisa[] = [
  {
    id: 'plataforma',
    titulo: 'Ajude-nos a melhorar',
    intro: 'Conte o que travou, confundiu ou poderia ser melhor na plataforma.',
    tempo: '1 minuto',
    perguntas: [
      { id: 'assunto', texto: 'Sobre o que você quer falar?', tipo: 'escolha', opcoes: ['Algo não funcionou', 'Algo está confuso', 'Tenho uma ideia', 'Encontrei um erro no conteúdo', 'Gostei de algo'] },
      { id: 'relato', texto: 'O que aconteceu ou o que você sugere?', tipo: 'texto', obrigatoria: true },
      { id: 'impacto', texto: 'Quanto isso atrapalhou seu estudo?', tipo: 'escolha', opcoes: ['Nada', 'Um pouco', 'Muito', 'Não consegui continuar'], se: { id: 'assunto', valores: ['Algo não funcionou', 'Algo está confuso'] } },
      { id: 'email', texto: 'Quer receber uma resposta? Deixe seu e-mail.', tipo: 'email' },
    ],
  },
  {
    id: 'inicio',
    modulo: 1,
    titulo: 'Primeiras impressões',
    intro: 'Você terminou o Módulo 1. Como foi começar?',
    tempo: '1 a 2 minutos',
    convite: 'Como foi começar o curso? São 5 perguntas rápidas.',
    perguntas: [
      { id: 'comeco', texto: 'Como foi começar a usar o curso?', tipo: 'escala', pontas: ['Muito difícil', 'Muito fácil'] },
      { id: 'ritmo', texto: 'O ritmo das aulas até aqui está:', tipo: 'escolha', opcoes: ['Lento demais', 'Bom', 'Rápido demais'] },
      { id: 'clareza', texto: 'As explicações do Módulo 1 foram:', tipo: 'escala', pontas: ['Muito confusas', 'Muito claras'] },
      { id: 'ajudou', texto: 'O que mais ajudou você a entender?', tipo: 'varias', max: 2, opcoes: ['Textos', 'Desenhos e telas', 'Experimentos', 'Certo e errado', 'Quiz', 'Faça agora'] },
      { id: 'travou', texto: 'Teve algum momento em que você se perdeu ou pensou em parar? Qual?', tipo: 'texto' },
    ],
  },
  {
    id: 'metade',
    modulo: 7,
    titulo: 'Metade do caminho',
    intro: 'Você já fez 48 das 96 aulas. O que está funcionando, e o que não está?',
    tempo: '2 minutos',
    convite: 'Você chegou à metade do curso. O que deveria mudar na segunda parte?',
    perguntas: [
      { id: 'aplicar', texto: 'Quanto você se sente capaz de aplicar o que aprendeu num projeto?', tipo: 'escala', pontas: ['Nada', 'Totalmente'] },
      { id: 'usou', texto: 'Você já usou algo do curso num trabalho ou projeto?', tipo: 'escolha', opcoes: ['Sim', 'Ainda não'] },
      { id: 'usou-que', texto: 'O que você usou?', tipo: 'texto', se: { id: 'usou', valores: ['Sim'] } },
      { id: 'melhor', texto: 'Qual módulo mais ajudou até agora?', tipo: 'escolha', opcoes: ate7 },
      { id: 'pior', texto: 'Qual módulo precisa melhorar?', tipo: 'escolha', opcoes: [...ate7, 'Nenhum'] },
      { id: 'pior-que', texto: 'O que faltou nele?', tipo: 'texto', se: { id: 'pior', valores: ate7 } },
      { id: 'dificulta', texto: 'O que mais dificulta manter o estudo?', tipo: 'escolha', opcoes: ['Falta de tempo', 'Aulas longas', 'Conteúdo difícil', 'Perdi o interesse', 'Nada'] },
      { id: 'mudar', texto: 'Se pudesse mudar uma coisa na segunda metade, o que seria?', tipo: 'texto' },
    ],
  },
  {
    id: 'final',
    modulo: 16,
    titulo: 'Fim do curso',
    intro: 'Você terminou o curso. O que ele mudou para você?',
    tempo: '3 minutos',
    convite: 'O curso cumpriu o que prometeu? Sua opinião decide as próximas mudanças.',
    perguntas: [
      { id: 'geral', texto: 'No geral, qual é sua satisfação com o curso?', tipo: 'escala', pontas: ['Muito insatisfeito', 'Muito satisfeito'] },
      { id: 'consegue', texto: 'O que você consegue fazer hoje que não conseguia antes?', tipo: 'texto' },
      { id: 'preparo', texto: 'Você se sente preparado para trabalhar com UI/UX?', tipo: 'escala', pontas: ['Nada', 'Totalmente'] },
      { id: 'valor', texto: 'Que parte teve mais valor para você?', tipo: 'texto' },
      { id: 'cortar', texto: 'O que devemos cortar, encurtar ou refazer?', tipo: 'texto' },
      { id: 'recomenda', texto: 'De 0 a 10, quanto você recomendaria o curso a um colega?', tipo: 'nota', pontas: ['De jeito nenhum', 'Com certeza'] },
      { id: 'motivo', texto: 'Qual é o principal motivo da sua nota?', tipo: 'texto', se: { id: 'recomenda', valores: ['*'] } },
      { id: 'depoimento', texto: 'Podemos usar sua resposta como depoimento?', tipo: 'escolha', opcoes: ['Não', 'Sim, sem meu nome', 'Sim, com meu nome'] },
      { id: 'nome', texto: 'Como devemos escrever seu nome?', tipo: 'curto', se: { id: 'depoimento', valores: ['Sim, com meu nome'] } },
    ],
  },
];

export const pesquisaDoModulo = (n: number) => pesquisas.find((p) => p.modulo === n);
