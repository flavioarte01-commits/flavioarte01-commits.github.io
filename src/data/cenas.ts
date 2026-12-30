/**
 * Cenas fictícias desenhadas por <Cena>, usadas em EstadosDaTela, ParDeTelas e CacaAoErro.
 * Parte: t texto, e estilo (classe p-… em cena.css), m número da legenda, x problema a achar, w largura em %.
 */
export interface Parte { t: string; e?: string; m?: number; x?: string; w?: number }
export type Linha = Parte[] | { cartao: Linha[] } | { colunas: Linha[][]; fixas?: boolean };
export interface Cena { descricao: string; formato?: 'app' | 'solta' | 'papel' | 'slide' | 'celular'; titulo?: string; menu?: string[]; secao?: string; linhas: Linha[] }

export const p = (t: string, e?: string, m?: number): Parte => ({ t, e, m });
const x = (t: string, e: string, motivo: string): Parte => ({ t, e, x: motivo });
const vao: Parte = { t: '', e: 'espaco' };
export const par = (r: string, v: string, m?: number): Linha => [p(r, 'suave', m), vao, p(v, 'forte')];
export const achados = (ls: Linha[]): Parte[] => ls.flatMap((l) => Array.isArray(l) ? l.filter((i) => i.x) : 'cartao' in l ? achados(l.cartao) : l.colunas.flatMap(achados));

export const cenas: Record<string, Cena> = {
  /* ——— Módulo 2 ——— */
  'plano-pesquisa': { formato: 'papel', titulo: 'Plano de pesquisa', descricao: 'Documento de meia página com decisão, perguntas, método, participantes e prazo.', linhas: [
    [p('Decisão', 'forte', 1)], [p('Vale criar um lembrete de aprovação ou melhorar a tela que o cliente vê?')],
    [p('Preciso saber', 'forte', 2)], [p('O que acontece entre o envio de uma peça e o “aprovado”?')],
    [p('Método', 'forte', 3)], [p('Entrevista: ainda não conhecemos as causas.')],
    [p('Quem', 'forte', 4)], [p('Quem enviou uma peça para aprovação nos últimos 30 dias.')],
    [p('Prazo', 'forte', 5)], [p('Decidir em 2 semanas.')] ] },
  'convite': { formato: 'celular', titulo: 'Convite', descricao: 'Mensagem de convite com tema, tempo, gravação e direito de recusar.', linhas: [
    [p('Oi! Estudo como estúdios pequenos recebem aprovação de clientes.', 'ia', 1)],
    [p('São 20 minutos contando a última vez que você enviou uma peça.', 'ia', 2)],
    [p('Gravo só para anotar, apago em 60 dias e não uso seu nome.', 'ia', 3)],
    [p('Se não quiser ou precisar parar no meio, tudo bem.', 'ia', 4)] ] },
  'survey-ruim': { titulo: 'Pergunta 3 de 24', descricao: 'Pergunta de pesquisa com escala desequilibrada: “O quanto você ama receber feedback rápido e claro?”, opções Amo, Gosto muito, Gosto.', linhas: [
    [p('O quanto você ama receber feedback rápido e claro?', 'forte')], [p('○ Amo')], [p('○ Gosto muito')], [p('○ Gosto')] ] },
  'survey-boa': { titulo: 'Pergunta 3 de 8', descricao: 'Pergunta corrigida: “Na última peça que você enviou, quanto tempo levou até a primeira resposta?”, com cinco opções, incluindo Ainda não respondeu.', linhas: [
    [p('Na última peça que você enviou, quanto tempo levou até a primeira resposta?', 'forte')], [p('○ No mesmo dia')], [p('○ De 1 a 3 dias')], [p('○ De 4 a 7 dias')], [p('○ Mais de 7 dias')], [p('○ Ainda não respondeu')] ] },
  'persona-ruim': { formato: 'papel', titulo: 'Bruno, 34', descricao: 'Ficha com foto, idade, hobbies e uma frase genérica.', linhas: [
    [p('Foto de banco de imagem', 'imagem')], [p('Casado, dois gatos, ama viajar')], [p('“Quero praticidade no meu dia a dia.”', 'citado')], [p('Usa iPhone e Instagram')] ] },
  'persona-util': { formato: 'papel', titulo: 'Quem aprova pelo celular', descricao: 'Ficha com contexto, objetivo, o que faz hoje, dificuldade e a origem de cada informação.', linhas: [
    par('Contexto', 'Dono de loja, aprova entre um cliente e outro'), par('Objetivo', 'Responder em menos de 2 minutos'), par('Hoje', 'Olha a peça no WhatsApp, sem zoom'), par('Dificuldade', 'Não sabe qual versão é a última'), [p('Evidência: P2 e P6 (fictício)', 'chipon')] ] },
  'blueprint': { titulo: 'Aprovação de uma peça', descricao: 'Service blueprint em três etapas, com três faixas: o que o cliente faz, o que ele vê e o que acontece nos bastidores. A dor está nos bastidores da segunda etapa.', linhas: [
    [p('O cliente faz', 'suave', 1)], { fixas: true, colunas: [[[p('Recebe o link', 'bloco')]], [[p('Pede um ajuste', 'bloco')]], [[p('Aprova', 'bloco')]]] },
    [p('O cliente vê', 'suave', 2)], { fixas: true, colunas: [[[p('A peça', 'bloco2')]], [[p('“Recebido”', 'bloco2')]], [[p('Versão final', 'bloco2')]]] },
    [p('Bastidores', 'suave', 3)], { fixas: true, colunas: [[[p('Exportar arquivo', 'bloco2')]], [[p('Copiar o pedido à mão para outra lista', 'mal')]], [[p('Arquivar versões', 'bloco2')]]] } ] },

  /* ——— Módulo 4 ——— */
  'ag-acao': { formato: 'app', secao: 'Projetos', titulo: 'Padaria Aurora', descricao: 'Botão “Resumir reunião” ao lado das notas; o resultado aparece logo abaixo.', linhas: [
    { cartao: [[p('Notas da reunião', 'forte'), vao, p('Resumir reunião', 'botao', 1)], [p('Abrir a segunda loja em fevereiro, logo antes do cardápio…', 'suave')]] },
    { cartao: [[p('Resumo', 'forte', 2)], [p('• Loja nova em fevereiro')], [p('• Logo primeiro, cardápio depois')]] } ] },
  'ag-copiloto': { formato: 'app', secao: 'Projetos', titulo: 'Resumo da reunião', descricao: 'Texto sendo escrito, com a continuação sugerida em cinza e os botões Aceitar e Ignorar.', linhas: [
    { cartao: [[p('A loja nova abre em fevereiro. O logo vem primeiro,'), p('e o cardápio começa depois da aprovação.', 'suave', 1)], [p('Aceitar', 'neutro', 2), p('Ignorar', 'link')]] } ] },
  'ag-chat': { formato: 'app', secao: 'Projetos', titulo: 'Conversa', descricao: 'Conversa: a pessoa pergunta o que combinar primeiro com o cliente e o assistente responde com duas opções.', linhas: [
    [p('O que eu combino primeiro com a padaria?', 'eu', 1)], [p('Dá para começar pela data da loja ou pela lista de peças. Qual está mais incerta?', 'ia', 2)], [p('Escreva sua dúvida…', 'campo')] ] },
  'ag-agente': { formato: 'app', secao: 'Projetos', titulo: 'Preparar a próxima reunião', descricao: 'Agente em execução: duas etapas feitas, uma em andamento e uma esperando aprovação, com botão Parar.', linhas: [
    { cartao: [[p('✓ Leu as notas', 'ok', 1)], [p('✓ Listou as pendências', 'ok')], [p('Montando a pauta…', 'forte')], [p('Enviar a pauta ao cliente: espera a sua aprovação', 'suave', 2)]] }, [p('Parar', 'neutro', 3)] ] },
  'cob-vazio-ruim': { formato: 'app', secao: 'Financeiro', titulo: 'Assistente de cobrança', descricao: 'Tela quase vazia com um campo “Pergunte qualquer coisa”.', linhas: [[p('Olá! Como posso ajudar?', 'grande')], [p('Pergunte qualquer coisa…', 'campo')]] },
  'cob-vazio-bom': { formato: 'app', secao: 'Financeiro', titulo: 'Assistente de cobrança', descricao: 'Tela com a cobrança atrasada já carregada, três exemplos clicáveis e a escolha do tom.', linhas: [
    { cartao: [[p('Café Nativo · R$ 1.600', 'forte')], [p('Venceu há 6 dias · nenhum lembrete enviado', 'suave')]] },
    [p('Escrever o 1º lembrete', 'chip'), p('Propor nova data', 'chip'), p('Dividir em 2 vezes', 'chip')], [p('Tom:', 'suave'), p('Leve', 'chipon'), p('Firme', 'chip')] ] },
  'ia-sem-fonte': { titulo: 'Assistente', descricao: 'Pergunta sobre rodadas de revisão. Resposta: “São 3 rodadas”, sem fonte.', linhas: [[p('Quantas rodadas de revisão combinei com a Aurora?', 'eu')], [p('São 3 rodadas de revisão.', 'ia')]] },
  'ia-com-fonte': { titulo: 'Assistente', descricao: 'A mesma pergunta. Resposta: 2 rodadas, com link para a cláusula 4 do contrato e trecho citado; a sugestão de prazo aparece marcada como sugestão.', linhas: [[p('Quantas rodadas de revisão combinei com a Aurora?', 'eu')], [p('2 rodadas.', 'ia')], [p('“…com até 2 (duas) rodadas de revisão…”', 'citado')], [p('Contrato, cláusula 4', 'link')], [p('Sugestão', 'chip'), p('avise a cliente na 1ª rodada.', 'suave')]] },
  'aut-sugere': { titulo: 'Organizar arquivos', descricao: 'O assistente sugere uma pasta e a pessoa escolhe.', linhas: [[p('Parece que 8 arquivos são da versão final.')], [p('Mover para “Finais”', 'botao', 1), p('Agora não', 'link')]] },
  'aut-rascunha': { titulo: 'Organizar arquivos', descricao: 'O assistente mostra a organização pronta, editável, à espera de aprovação.', linhas: [[p('Preparei esta organização. Nada foi movido ainda.')], { cartao: [par('Finais', '8 arquivos', 1), par('Rascunhos', '23 arquivos')] }, [p('Aplicar', 'botao', 2), p('Editar', 'neutro')]] },
  'aut-avisa': { titulo: 'Organizar arquivos', descricao: 'O assistente já moveu os arquivos e oferece desfazer.', linhas: [[p('✓ Movi 8 arquivos para “Finais”.', 'ok')], [p('Desfazer', 'neutro', 1), p('Ver quais', 'link')]] },
  'aut-sozinho': { titulo: 'Atividade', descricao: 'Registro discreto de ações automáticas, sem interromper.', linhas: [[p('Hoje', 'suave', 1)], [p('Miniaturas criadas para 8 arquivos')], [p('Cópia de segurança às 14:32')]] },
  'fb-espera': { titulo: 'Organizador de feedback', descricao: 'Espera com etapas: leu 14 comentários, agrupando por tela, botão Cancelar.', linhas: [[p('✓ Li 14 comentários', 'ok', 1)], [p('Agrupando por tela…', 'forte')], [p('Costuma levar 20 segundos', 'suave')], [p('Cancelar', 'neutro', 2)]] },
  'fb-erro': { titulo: 'Organizador de feedback', descricao: 'Erro: não foi possível agrupar; os 14 comentários estão salvos; botões Tentar de novo e Organizar à mão.', linhas: [[p('Não consegui agrupar os comentários', 'forte', 1)], [p('Os 14 comentários estão salvos nesta rodada.', 'ok', 2)], [p('Tentar de novo', 'botao'), p('Organizar à mão', 'neutro', 3)]] },
  'fb-planob': { titulo: 'Organizar à mão', descricao: 'Lista manual com os comentários e um seletor de tela para cada um.', linhas: [{ cartao: [[p('“O logo ficou pequeno”'), vao, p('Capa ▾', 'chip', 1)], [p('“Trocar a foto do pão”'), vao, p('Escolher ▾', 'chip')]] }, [p('2 de 14 na tela', 'suave')]] },
  'priv-tudo': { titulo: 'O que vai para a IA', descricao: 'Mensagem inteira do cliente, com nome, telefone, endereço e dado de saúde.', linhas: [[p('Oi, é a Helena, 11 90000-0000. A loja da Rua das Flores, 120, abre em fevereiro. Estou de licença médica, fale com meu irmão. Preciso do logo e do cardápio.', 'ia')]] },
  'priv-minimo': { titulo: 'O que vai para a IA', descricao: 'A mesma mensagem com nome, telefone, endereço e saúde cobertos; sobra o pedido.', linhas: [[p('Oi, é a', 'texto'), p('nome', 'riscado'), p('telefone', 'riscado'), p('A loja da'), p('endereço', 'riscado'), p('abre em fevereiro.'), p('dado de saúde', 'riscado'), p('Preciso do logo e do cardápio.')], [p('4 dados cobertos antes de enviar', 'chipon')]] },

  /* ——— Módulo 5 ——— */
  'menu-sistema': { titulo: 'FechouAí', descricao: 'Menu com CRM, Gerador, IA e Configurações. O CRM está aberto e mostra “Entidades”.', linhas: [[p('CRM', 'chipon'), p('Gerador', 'chip'), p('IA', 'chip'), p('Config.', 'chip')], { cartao: [[p('Entidades', 'forte')], [p('Padaria Aurora')], [p('Café Nativo')]] }] },
  'menu-tarefa': { titulo: 'FechouAí', descricao: 'Menu com Início, Clientes, Projetos e Financeiro. O Financeiro está aberto e mostra Contratos, Cobranças e Recibos.', linhas: [[p('Início', 'chip'), p('Clientes', 'chip'), p('Projetos', 'chip'), p('Financeiro', 'chipon')], { cartao: [[p('Contratos', 'link')], [p('Cobranças', 'link')], [p('Recibos', 'link')]] }] },
  'nav-lateral': { titulo: 'Padaria Aurora', descricao: 'Menu lateral com quatro seções sempre à vista e a atual destacada; ao lado, abas do projeto e o conteúdo.', linhas: [{ fixas: true, colunas: [[[p('Início')], [p('Clientes')], [p('Projetos', 'chipon', 1)], [p('Financeiro')]], [[p('Proposta', 'chipon', 2)], [p('Revisões', 'chip'), p('Arquivos', 'chip')], [p('Logo e cardápio', 'forte')], [p('Entrega em 12/01', 'suave')]]] }] },
  'nav-hamburguer': { titulo: '☰', descricao: 'Só um ícone de três linhas no topo. Nenhuma seção à vista.', linhas: [{ cartao: [[p('Padaria Aurora', 'forte', 1)], [p('Logo e cardápio', 'suave')]] }, { cartao: [[p('Café Nativo', 'forte')], [p('Posts do mês', 'suave')]] }] },
  'nav-celular': { formato: 'celular', titulo: 'Projetos', descricao: 'Celular com barra inferior de quatro destinos: Início, Clientes, Projetos e Mais.', linhas: [{ cartao: [[p('Padaria Aurora', 'forte')], [p('Logo e cardápio', 'suave')]] }, { cartao: [[p('Café Nativo', 'forte')]] }, { fixas: true, colunas: [[[p('Início', 'mini', 1)]], [[p('Clientes', 'mini')]], [[p('Projetos', 'mini')]], [[p('Mais', 'mini', 2)]]] }] },

  /* ——— Módulo 6 ——— */
  'golfo-ruim': { titulo: 'Padaria Aurora', descricao: 'Ícone de quadrado com seta, sem rótulo, e nenhuma resposta depois do clique.', linhas: [[p('Logo e cardápio'), vao, p('⇥', 'neutro')], [p('(clicou, e a tela continuou igual)', 'suave')]] },
  'golfo-bom': { titulo: 'Padaria Aurora', descricao: 'Botão “Concluir projeto” e a resposta: projeto concluído, link do cliente fechado, com Reabrir.', linhas: [[p('Logo e cardápio'), vao, p('Concluir projeto', 'botao')], { cartao: [[p('✓ Projeto concluído', 'ok')], [p('O link do cliente foi fechado.', 'suave')], [p('Reabrir', 'link')]] }] },
  'caca-sinais': { titulo: 'Projeto', descricao: 'Tela de projeto do FechouAí com partes clicáveis para investigar.', linhas: [
    [p('Voltar', 'link'), vao, p('Compartilhar', 'botao')],
    [x('Últimas novidades', 'link', '“Últimas novidades” tem sublinhado e cor de link, mas é só um título. Sinal enganoso: tire o sublinhado.')],
    { cartao: [[x('Café Nativo', 'texto', '“Café Nativo” abre a ficha do cliente, mas parece texto comum. Ação escondida: use a cor de link.')], [p('Posts do mês · entrega em 12/01', 'suave')]] },
    [x('Editar prazo', 'suave', '“Editar prazo” está em cinza de legenda. A ação existe, mas parece uma observação: dê contorno ou ícone de lápis.'), vao, p('Enviar para aprovação', 'neutro')] ] },
  'resp-desktop': { formato: 'app', secao: 'Projetos', titulo: 'Revisões', descricao: 'Tabela larga com peça, versão, pedido, responsável e prazo.', linhas: [{ fixas: true, colunas: [[[p('Peça', 'suave')], [p('Logo')], [p('Cardápio')]], [[p('Versão', 'suave')], [p('v3')], [p('v1')]], [[p('Pedidos', 'suave')], [p('2')], [p('5')]], [[p('Prazo', 'suave')], [p('Hoje')], [p('12/01')]]] }, [p('Enviar versão', 'botao', 1)]] },
  'resp-encolhido': { formato: 'celular', titulo: 'Revisões', descricao: 'A mesma tabela espremida no celular, com letra minúscula e botão pequeno.', linhas: [{ fixas: true, colunas: [[[p('Peça', 'mini')], [p('Logo', 'mini')], [p('Cardápio', 'mini')]], [[p('Versão', 'mini')], [p('v3', 'mini')], [p('v1', 'mini')]], [[p('Pedidos', 'mini')], [p('2', 'mini')], [p('5', 'mini')]], [[p('Prazo', 'mini')], [p('Hoje', 'mini')], [p('12/01', 'mini')]]] }, [p('Enviar versão', 'link', 1)]] },
  'resp-adaptado': { formato: 'celular', titulo: 'Para hoje', descricao: 'No celular, um cartão por peça, começando pela mais urgente, e o botão largo no rodapé.', linhas: [{ cartao: [[p('Logo · v3', 'forte', 1), vao, p('Hoje', 'mal')], [p('2 pedidos do cliente', 'suave')]] }, { cartao: [[p('Cardápio · v1', 'forte'), vao, p('12/01', 'suave')], [p('5 pedidos', 'suave')]] }, [p('Ver pedidos do logo', 'botao', 2)]] },

  /* ——— Módulo 8 ——— */
  'caca-h15': { titulo: 'Cobranças', descricao: 'Tela de cobranças do FechouAí com partes clicáveis para investigar.', linhas: [
    [x('Títulos a receber em aberto', 'forte', 'H2, mundo real: “títulos em aberto” é língua de sistema. Quem usa diz “Cobranças a receber”.')],
    { cartao: [[p('Café Nativo · R$ 1.600', 'forte'), vao, p('Atrasada há 6 dias', 'mal')], [x('Processando', 'suave', 'H1, status: “Processando” o quê, e até quando? Diga “Enviando lembrete… falta pouco”.')], [p('Ver histórico', 'link')]] },
    [x('Mandar lembrete', 'botao', 'H4, consistência: aqui é “Mandar lembrete”, ao lado é “Remeter aviso”. Uma ação, um nome só.'), p('Remeter aviso', 'neutro')],
    [x('Cancelar todas', 'perigo', 'H5, prevenção de erros: a ação mais destrutiva está solta e fácil de acertar sem querer. Afaste e peça confirmação.')],
    [x('Lembrete enviado. Não é possível voltar atrás.', 'suave', 'H3, controle: falta uma saída. Segure o envio por alguns segundos e ofereça “Desfazer”.')] ] },
  'caca-h610': { titulo: 'Novo contrato', descricao: 'Formulário de contrato do FechouAí com partes clicáveis para investigar.', linhas: [
    [x('Digite o código do cliente (veja em Clientes)', 'campo', 'H6, reconhecer: ninguém lembra um código. Mostre uma lista de clientes para escolher.')],
    [p('Valor total (R$)', 'campo')],
    [x('Cor do cabeçalho, fonte, margem, marca-d’água…', 'campo', 'H8, minimalismo: opções raras disputam atenção com o essencial. Guarde em “Aparência”.')],
    [x('Preencha as 14 cláusulas à mão', 'suave', 'H7, eficiência: quem faz contrato toda semana precisa de um atalho, como “Usar meu último modelo”.')],
    [x('Erro: valor nulo na posição 3', 'mal', 'H9, recuperar de erros: diga o que houve e a saída. “Falta o valor total. Preencha para continuar.”')],
    [p('Salvar rascunho', 'neutro'), p('Criar contrato', 'botao')],
    [x('Dúvidas? Baixe o manual (PDF, 48 páginas)', 'link', 'H10, ajuda: a ajuda precisa estar ao lado da dúvida, não num arquivo à parte.')] ] },
  'achado': { formato: 'papel', titulo: 'Achado 07', descricao: 'Ficha de um achado com onde, problema, heurística, severidade e correção.', linhas: [
    par('Onde', 'Contratos, tela de assinatura', 1), par('Problema', 'O botão “Assinar” some abaixo da dobra', 2), par('Heurística', 'H1, visibilidade do status', 3), par('Severidade', '3 · grave', 4), [p('Afeta todo contrato longo e trava a assinatura.', 'suave')], par('Correção', '“Assinar” fixo no rodapé', 5) ] },
  'planilha-solta': { titulo: 'Achados', descricao: 'Lista de cinco problemas na ordem em que foram encontrados, com quatro colunas de sessão preenchidas de forma irregular.', linhas: [
    [p('Achado', 'suave'), vao, p('Passadas · gravidade', 'suave')],
    ...([['Texto cinza demais no rodapé', '●○○○', '1'], ['“Assinar” fora da tela', '●●●●', '3'], ['Fonte do título diferente', '○●○○', '1'], ['Não acha o contrato antigo', '●●○●', '3'], ['Data sem o ano', '○●●○', '2']] as const).map(([a, b, c]): Linha => [p(a), vao, p(b, 'forte'), p(c, 'chip')]) ] },
  'planilha-ordenada': { titulo: 'Entram nesta rodada', descricao: 'Os mesmos problemas ordenados: dois graves e frequentes no topo, em destaque; os outros três num lote de ajustes.', linhas: [
    { cartao: [[p('“Assinar” fora da tela', 'forte', 1), vao, p('4 de 4', 'forte'), p('3', 'chipon')], [p('Não acha o contrato antigo', 'forte'), vao, p('3 de 4', 'forte'), p('3', 'chipon')]] },
    [p('Lote de ajustes', 'suave', 2)], [p('Data sem o ano', 'suave'), vao, p('2 de 4', 'suave')], [p('Fonte do título, cinza do rodapé', 'suave'), vao, p('1 de 4', 'suave')] ] },
  'cinco-confusa': { descricao: 'Página com slogan vago, três botões iguais e sem dizer o que é o serviço.', linhas: [[p('Transforme o seu amanhã', 'grande')], [p('Soluções integradas para quem busca excelência em cada detalhe da jornada.', 'suave')], [p('Saiba mais', 'botao'), p('Conheça', 'botao'), p('Começar', 'botao')], [p('Foto de pessoas sorrindo', 'imagem')]] },
  'cinco-clara': { descricao: 'Página que diz o que é o serviço: pão fresco na porta às 7h, com preço e um botão principal.', linhas: [[p('Pão fresco na sua porta às 7h', 'grande')], [p('Assinatura semanal da Padaria Aurora, a partir de R$ 29.', 'suave')], [p('Montar minha cesta', 'botao'), p('Ver bairros atendidos', 'link')], [p('Foto da cesta de pães', 'imagem')]] },

  /* ——— Módulo 9 ——— */
  'micro-antes': { titulo: 'Configuração', descricao: 'Tela com textos vagos: “Parâmetros de recebimento”, “Informe os dados”, botões OK e Cancelar.', linhas: [[p('Parâmetros de recebimento', 'forte')], [p('Informe os dados para prosseguir com a operação.', 'suave')], [p('Chave', 'campo')], [p('OK', 'botao'), p('Cancelar', 'neutro')]] },
  'micro-depois': { titulo: 'Como você quer receber?', descricao: 'A mesma tela com textos claros: o que é, para que serve, exemplo no rótulo e botão “Salvar chave Pix”.', linhas: [[p('Sua chave Pix aparece nas cobranças que você envia.', 'suave')], [p('Chave Pix (e-mail, celular ou CNPJ)', 'forte')], [p('ola@estudio.com', 'campo')], [p('Salvar chave Pix', 'botao'), p('Fazer depois', 'link')]] },
  'onb-carrossel': { formato: 'celular', titulo: 'Bem-vindo!', descricao: 'Tutorial de entrada, tela 1 de 6, com texto genérico e os botões Próximo e Pular.', linhas: [[p('Ilustração', 'imagem')], [p('Conheça a área de contratos', 'forte')], [p('Aqui você poderá criar, editar e gerenciar contratos.', 'suave')], [p('● ○ ○ ○ ○ ○', 'suave')], [p('Próximo', 'botao'), p('Pular', 'link')]] },
  'onb-acao': { formato: 'celular', titulo: 'Seu primeiro contrato', descricao: 'Primeira tela já com uma ação: escolher um modelo pronto; dica curta aparece junto do campo.', linhas: [[p('Comece de um modelo e mude só o que precisar.', 'suave')], { cartao: [[p('Identidade visual', 'forte')], [p('2 rodadas de revisão', 'suave')]] }, { cartao: [[p('Posts mensais', 'forte')]] }, [p('Dica: “rodada” é um conjunto de ajustes enviado de uma vez.', 'citado')], [p('Usar este modelo', 'botao')]] },
  'tom-errado': { titulo: 'Eita!', descricao: 'Mensagem com humor num momento ruim: “Ops! Seu contrato foi passear e não voltou”.', linhas: [[p('Seu contrato foi passear e não voltou 🙈', 'forte')], [p('Que tal um café enquanto a gente procura?', 'suave')], [p('Bora!', 'botao')]] },
  'tom-certo': { titulo: 'Não conseguimos abrir este contrato', descricao: 'Mensagem séria e clara: o arquivo está salvo, com botões Tentar de novo e Baixar a cópia de ontem.', linhas: [[p('O arquivo está guardado e nada foi perdido.', 'forte')], [p('Tente de novo em alguns minutos ou use a cópia de ontem.', 'suave')], [p('Tentar de novo', 'botao'), p('Baixar cópia', 'neutro')]] },

  /* ——— Módulo 10 ——— */
  'real-ideal': { formato: 'app', secao: 'Projetos', titulo: 'Projetos', descricao: 'Três cartões iguais, com nomes curtos e fotos bonitas.', linhas: [{ fixas: true, colunas: ['Aurora', 'Nativo', 'Marés'].map((n): Linha[] => [[p('Foto', 'imagem')], [p(n, 'forte')], [p('2 peças', 'suave')]]) }] },
  'real-extremo': { formato: 'app', secao: 'Projetos', titulo: 'Projetos', descricao: 'O mesmo desenho com conteúdo real: um nome enorme estica o cartão, um projeto sem foto e um sem peças.', linhas: [{ fixas: true, colunas: [[[p('Foto', 'imagem')], [p('Associação dos Produtores de Café do Vale Verde', 'forte', 1)], [p('148 peças', 'suave')]], [[p('Zé', 'forte', 2)], [p('', 'suave')]], [[p('Foto', 'imagem')], [p('Marés', 'forte')], [p('0 peças', 'suave', 3)]]] }] },
  'real-pronto': { formato: 'app', secao: 'Projetos', titulo: 'Projetos', descricao: 'Versão preparada: lista em linhas, nome cortado com reticências, iniciais no lugar da foto e “Adicionar peça” onde não há nenhuma.', linhas: [{ cartao: [[p('AP', 'chip'), p('Associação dos Produtores de Ca…', 'forte', 1)], [p('148 peças', 'suave')]] }, { cartao: [[p('ZÉ', 'chip', 2), p('Zé', 'forte'), vao, p('3 peças', 'suave')]] }, { cartao: [[p('LM', 'chip'), p('Livraria Marés', 'forte'), vao, p('Adicionar peça', 'link', 3)]] }] },

  /* ——— Módulos 11 e 12 ——— */
  'caca-a11y': { titulo: 'Cadastro de cliente', descricao: 'Formulário do FechouAí com partes clicáveis para investigar.', linhas: [
    [x('Nome', 'campo', 'Rótulo dentro do campo: some quando a pessoa digita. Deixe o rótulo sempre visível (3.3.2).')],
    [p('E-mail', 'mal')], [p('ola@cafenativo.com', 'campo')],
    [x('Os campos em vermelho são obrigatórios', 'mal', 'Só a cor avisa: quem não distingue o vermelho não sabe o que preencher. Some o texto “obrigatório” (1.4.1).')],
    [x('🗑', 'neutro', 'Botão só com ícone: sem nome, o leitor de tela diz “botão”. Dê o nome “Excluir cliente” (4.1.2).'), p('Salvar cliente', 'botao')],
    [x('Clique aqui', 'link', 'Link que não se explica: numa lista de links, “Clique aqui” não diz nada. Use “Ver política de dados” (2.4.4).')],
    [x('Sua sessão termina em 60 s', 'suave', 'Tempo curto sem controle: quem lê ou digita devagar perde tudo. Ofereça “Preciso de mais tempo” (2.2.1).')] ] },
  'doc-componente': { formato: 'papel', titulo: 'Etiqueta', descricao: 'Página de documentação da etiqueta: quando usar, quando não usar, anatomia, texto e acessibilidade.', linhas: [
    [p('Mostra a situação de um item, em uma ou duas palavras.', 'suave')], [p('✓ Aprovada', 'ok'), p('◷ Vence logo', 'alerta'), p('! Atrasada', 'mal')],
    { colunas: [[[p('Use', 'ok', 1)], [p('Situação que muda sozinha: prazo, aprovação.')]], [[p('Não use', 'mal', 2)], [p('Como botão ou filtro. Para isso, use Chip.')]]] },
    par('Partes', 'ícone + rótulo', 3), par('Texto', 'até 2 palavras, sem ponto final', 4), par('Acesso', 'nunca só a cor', 5) ] },

  /* ——— Módulos 13 a 16 ——— */
  'slide-cronologico': { formato: 'slide', titulo: 'Processo', descricao: 'Slide 1 de 32 com a lista de etapas: imersão, benchmark, wireframes, testes.', linhas: [[p('1. Imersão')], [p('2. Benchmark de 9 apps')], [p('3. 14 wireframes')], [p('4. 3 rodadas de avaliação')], [p('Slide 1 de 32', 'mini')]] },
  'slide-piramide': { formato: 'slide', descricao: 'Slide 1 de 6: “Proponho tirar 9 dos 14 campos do cadastro”, duas razões e um risco.', linhas: [[p('Proponho tirar 9 dos 14 campos do cadastro.', 'grande')], [p('1. Só 5 são usados para criar um contrato.')], [p('2. Os outros podem ser pedidos depois.')], [p('Risco: relatórios ficam incompletos no 1º mês.', 'suave')], [p('Slide 1 de 6', 'mini')]] },
  'escopo-vago': { formato: 'papel', titulo: 'Escopo: site da livraria', descricao: 'Escopo com itens vagos: criação do site, layout moderno, ajustes necessários, suporte.', linhas: [[p('• Criação do site')], [p('• Layout moderno e responsivo')], [p('• Ajustes necessários')], [p('• Suporte')]] },
  'escopo-claro': { formato: 'papel', titulo: 'Escopo: site da livraria', descricao: 'Escopo com quantidades: 4 páginas, 2 rodadas de revisão, celular e desktop, 15 dias de suporte. Fora: loja virtual, textos e fotos.', linhas: [par('Páginas', '4: início, agenda, sobre, contato'), par('Telas', 'celular e desktop'), par('Revisões', '2 rodadas, em um só envio cada'), par('Suporte', '15 dias depois do lançamento'), [p('Fora do escopo', 'mal')], [p('Loja virtual, textos, fotos e versão em inglês.')]] },
  'proposta-doc': { formato: 'papel', titulo: 'Agenda da livraria', descricao: 'Proposta de uma página: problema, solução, escopo, prazo com preço e próximo passo.', linhas: [
    [p('“Os eventos lotam, mas ninguém acha a agenda no site.”', 'citado', 1)], [p('Vamos redesenhar a agenda para que a pessoa ache o evento e reserve em um minuto.', 'forte', 2)],
    par('Inclui', '3 telas, 2 revisões', 3), par('Não inclui', 'pagamento on-line'), par('Prazo e valor', '3 semanas · R$ 5.400', 4), [p('Aprovar e agendar o início', 'botao', 5)], [p('Vale até 20/01', 'mini')] ] },
  'port-tudo': { titulo: 'Portfólio', descricao: 'Nove trabalhos de tipos diferentes, todos do mesmo tamanho: logo, flyer, app, embalagem, post, vídeo, site, camiseta, menu.', linhas: [{ fixas: true, colunas: [['Logo', 'Flyer', 'App'], ['Embalagem', 'Post', 'Vídeo'], ['Site', 'Camiseta', 'Menu']].map((c): Linha[] => c.map((t) => [p(t, 'imagem')])) }] },
  'port-curado': { titulo: 'Desenho produtos que as pessoas entendem', descricao: 'Portfólio com dois casos grandes, cada um com problema e papel, e uma faixa curta de trabalhos visuais.', linhas: [{ cartao: [[p('Caso 1 · Agenda de uma livraria', 'forte')], [p('Ninguém achava os eventos. Pesquisa, fluxo e telas.', 'suave')]] }, { cartao: [[p('Caso 2 · Aprovação pelo celular', 'forte')], [p('Estudo conceitual, com pesquisa simulada.', 'suave')]] }, { fixas: true, colunas: [[[p('Marca', 'imagem')]], [[p('Embalagem', 'imagem')]]] }] },
  'caso-telas': { formato: 'papel', titulo: 'App da livraria', descricao: 'Página de caso com quatro imagens de tela seguidas e a frase “Resultado: cliente adorou”.', linhas: [[p('Tela 1', 'imagem')], [p('Tela 2', 'imagem')], [p('Tela 3', 'imagem')], [p('Resultado: cliente adorou!')]] },
  'caso-decisao': { formato: 'papel', titulo: 'Por que a agenda virou lista', descricao: 'Uma decisão com problema, evidência rotulada como simulada, escolha com a tela e alternativa descartada.', linhas: [par('Problema', 'O calendário escondia os eventos da semana'), par('Evidência (simulada)', '4 de 5 procuraram por data, não por mês'), [p('Tela: lista por dia', 'imagem')], par('Escolha', 'Lista dos próximos 7 dias'), par('Descartado', 'Calendário com cores: exigia legenda')] },
  'tempo-visual': { titulo: 'Take-home de 4 horas', descricao: 'Barras de tempo: 15 minutos para entender, 15 para explorar, 3 horas e 20 para acabamento, 10 para explicar.', linhas: [[p('Entender · 15 min')], [{ t: '', e: 'medida', w: 7.5 }], [p('Explorar · 15 min')], [{ t: '', e: 'medida', w: 7.5 }], [p('Acabamento · 3 h 20')], [{ t: '', e: 'medida', w: 100 }], [p('Explicar · 10 min')], [{ t: '', e: 'medida', w: 5 }]] },
  'tempo-certo': { titulo: 'Take-home de 4 horas', descricao: 'Barras de tempo: 1 hora para entender e definir, 1 hora para explorar, 1 hora e meia para detalhar, 30 minutos para explicar.', linhas: [[p('Entender e definir · 1 h')], [{ t: '', e: 'medida', w: 30 }], [p('Explorar · 1 h')], [{ t: '', e: 'medida', w: 30 }], [p('Detalhar · 1 h 30')], [{ t: '', e: 'medida', w: 45 }], [p('Explicar · 30 min')], [{ t: '', e: 'medida', w: 15 }]] },
  'caso-topo': { formato: 'papel', descricao: 'Topo de um estudo de caso: título com a virada, rótulo de estudo conceitual, resumo em quatro linhas e uma imagem.', linhas: [
    [p('A agenda que ninguém achava virou uma lista', 'grande', 1)], [p('Estudo conceitual, com pesquisa simulada', 'chipon', 2)],
    par('Problema', 'A agenda ficava a 4 cliques do início', 3), par('Meu papel', 'Pesquisa, fluxo, telas'), par('Decisão', 'Trocar o calendário por uma lista', 4), par('A validar', 'Tempo até a reserva', 5), [p('Tela principal', 'imagem')] ] },
  'slide-cheio': { formato: 'slide', titulo: 'Decisão 2: agenda', descricao: 'Slide com seis linhas de texto pequeno e três imagens minúsculas.', linhas: [[p('Após a análise dos dados coletados na etapa de pesquisa, foi identificado que o calendário mensal apresentava problemas de escaneabilidade, o que motivou a equipe a estudar outras possibilidades de visualização, considerando os critérios definidos.', 'mini')], { fixas: true, colunas: [1, 2, 3].map((n): Linha[] => [[p(`Tela ${n}`, 'imagem')]]) }] },
  'slide-limpo': { formato: 'slide', descricao: 'Slide com uma frase, “O calendário escondia a semana”, e antes e depois lado a lado.', linhas: [[p('O calendário escondia a semana', 'grande')], { fixas: true, colunas: [[[p('Antes: mês', 'imagem')]], [[p('Depois: 7 dias', 'imagem')]]] }] },
};
