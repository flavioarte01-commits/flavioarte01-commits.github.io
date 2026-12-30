/**
 * Conteúdo das telas desenhadas do FechouAí (fictício), usado por <TelaPrumo>.
 * Para criar outra tela de lista, basta acrescentar uma entrada aqui.
 */
export type Estado = 'vazio' | 'carregando' | 'girando' | 'parcial' | 'erro' | 'ideal' | 'vazio-ruim' | 'erro-ruim';
type Mensagem = { titulo: string; texto: string; acao: string };
type Linha = { nome: string; detalhe: string; valor: string; status: string; tom: 'ok' | 'espera' | 'neutro' | 'atraso' };
export interface TelaLista {
  secao: string;
  titulo: string;
  nova: string;
  filtros: string[];
  vazio: Mensagem;
  erro: Mensagem;
  dica: string;
  linhas: Linha[];
}

export const telas = {
  propostas: {
    secao: 'Projetos',
    titulo: 'Propostas',
    nova: 'Nova proposta',
    filtros: ['Todas', 'Enviadas', 'Aprovadas'],
    vazio: { titulo: 'Nenhuma proposta ainda', texto: 'Cole o pedido de um cliente e o assistente monta o primeiro rascunho.', acao: 'Criar primeira proposta' },
    erro: { titulo: 'Não foi possível carregar as propostas', texto: 'A conexão caiu. Suas propostas continuam salvas.', acao: 'Tentar de novo' },
    dica: 'Quando o cliente aprova, a proposta vira projeto.',
    linhas: [
      { nome: 'Padaria Aurora', detalhe: 'Identidade visual', valor: 'R$ 4.800', status: 'Enviada', tom: 'espera' },
      { nome: 'Café Nativo', detalhe: 'Posts do mês', valor: 'R$ 1.600', status: 'Aprovada', tom: 'ok' },
      { nome: 'Clínica Vértice', detalhe: 'Site', valor: 'R$ 7.200', status: 'Rascunho', tom: 'neutro' },
      { nome: 'Livraria Marés', detalhe: 'Embalagem', valor: 'R$ 3.100', status: 'Aprovada', tom: 'ok' },
    ],
  },
  cobrancas: {
    secao: 'Financeiro',
    titulo: 'Cobranças',
    nova: 'Nova cobrança',
    filtros: ['Todas', 'A vencer', 'Atrasadas'],
    vazio: { titulo: 'Nenhuma cobrança ainda', texto: 'Quando uma proposta é aprovada, você cria a cobrança a partir dela.', acao: 'Criar cobrança' },
    erro: { titulo: 'Não foi possível carregar as cobranças', texto: 'A conexão caiu. Nenhum lembrete foi enviado nem perdido.', acao: 'Tentar de novo' },
    dica: 'O assistente rascunha o lembrete; você aprova antes do envio.',
    linhas: [
      { nome: 'Café Nativo', detalhe: 'Vence em 5 dias', valor: 'R$ 1.600', status: 'A vencer', tom: 'espera' },
      { nome: 'Padaria Aurora', detalhe: 'Venceu há 3 dias', valor: 'R$ 2.400', status: 'Atrasada', tom: 'atraso' },
      { nome: 'Livraria Marés', detalhe: 'Paga em 12/11', valor: 'R$ 3.100', status: 'Paga', tom: 'ok' },
      { nome: 'Clínica Vértice', detalhe: 'Paga em 03/11', valor: 'R$ 3.600', status: 'Paga', tom: 'ok' },
    ],
  },
} satisfies Record<string, TelaLista>;
export type NomeTela = keyof typeof telas;
