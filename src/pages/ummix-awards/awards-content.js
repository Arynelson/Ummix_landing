// All texts of the Ummix Awards 2027 landing (spec 035, RF-01 and PD-14).
// Source: award site preview with the regulation version of 21/12/2026 (voting rule D-19), with the calendar of decision D-21 (Edy, 22/12).
// Swap this file when the updated regulation arrives (Q-01). Contestants never live here: they come from the API.

export const EVENT = {
  name: 'Ummix Awards 2027',
  organizer: 'Ummix Ads Goiás Ltda., CNPJ 66.857.777/0001-85, por meio da Comissão Organizadora',
}

export const NAVIGATION = [
  { href: '#inicio', label: 'Início' },
  { href: '#categorias', label: 'Categorias' },
  { href: '#calendario', label: 'Calendário' },
  { href: '#regulamento', label: 'Regulamento' },
  { href: '#premiacao', label: 'Premiação' },
  { href: '#contato', label: 'Contato' },
]

export const ACTIONS = {
  vote: 'Votar',
  submitCase: 'Inscrever case',
  seeCategories: 'Ver as categorias',
  readRegulation: 'Ler o regulamento',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  pageNavigation: 'Seções do Ummix Awards 2027',
  skipToContent: 'Pular para o conteúdo',
  home: 'Ummix Ads, página inicial',
}

// RF-02: the notice text is fixed by the spec. Do not edit without updating the spec.
export const PLATFORM_NOTICE = {
  title: {
    vote: 'Votar no Ummix Awards 2027',
    case: 'Inscrever case no Ummix Awards 2027',
  },
  text: {
    vote: 'Para votar, você precisa de uma conta na Ummix Ads. Quem ainda não tem se cadastra grátis, em poucos minutos.',
    case: 'Para inscrever um case, você precisa de uma conta na Ummix Ads. Quem ainda não tem se cadastra grátis, em poucos minutos.',
  },
  login: 'Já tenho conta',
  signup: 'Criar conta grátis',
  close: 'Fechar aviso',
}

export const HERO = {
  kicker: 'Prêmio Ummix Ads • Edição 2027',
  title: 'Ummix Awards 2027',
  lead: 'O prêmio de quem fez o rádio e a TV darem resultado em 2026: anunciantes, agências, partners, instituições, emissoras, profissionais e artistas.',
  facts: [
    { value: '10 de março', label: 'Noite de premiação, data dos 2 anos da Ummix Ads' },
    { value: '26', label: 'Categorias, com vencedores em cada cidade e no estado' },
    { value: '1/1 a 28/2', label: 'Votação na plataforma Ummix Ads' },
    { value: 'R$ 60 mil', label: 'De potencial em cashback para os vencedores em 2027' },
  ],
}

export const CATEGORIES = {
  kicker: 'Categorias',
  title: 'Oito categorias decididas por voto',
  description: 'Usuários da Ummix Ads e júri convidado escolhem o melhor de cada categoria, com votação separada em cada cidade e no estado. Abaixo, quem concorre em cada categoria.',
  labels: {
    who: 'Quem concorre',
    how: 'Como se decide',
    winner: 'Quem vence',
    contestants: 'Concorrentes',
    loading: 'Carregando concorrentes…',
    empty: 'Concorrentes em breve',
    showAll: (total) => `Ver todos os ${total} concorrentes`,
    showLess: 'Ver menos concorrentes',
    cities: 'Cidades',
    duration: 'Duração',
    seconds: 's',
    audio: 'Ouvir o spot',
    video: 'Assistir ao VT',
    noMediaSupport: 'Seu navegador não reproduz este arquivo.',
    photoAlt: 'Foto de',
  },
  // Slugs follow spec 035, section 6. Texts from the preview, with the voting windows of D-21.
  items: [
    {
      slug: 'melhor-spot-de-radio',
      name: 'Melhor Spot de Rádio',
      who: 'Todos os spots de anunciantes veiculados pela plataforma em 2026.',
      how: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam em um concorrente por cidade e um no estado, de 1º de janeiro a 28 de fevereiro de 2027. O critério é a criatividade da peça.',
      winner: 'O maior resultado em cada cidade e no estado, em votações separadas: o voto dado numa cidade vale só para aquela cidade. O resultado soma a parte dos votos em cada grupo, com o peso do grupo.',
    },
    {
      slug: 'melhor-vt',
      name: 'Melhor VT',
      who: 'Todos os VTs de anunciantes veiculados pela plataforma em 2026.',
      how: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam em um concorrente por cidade e um no estado, de 1º de janeiro a 28 de fevereiro de 2027. O critério é a criatividade da peça.',
      winner: 'O maior resultado em cada cidade e no estado, em votações separadas: o voto dado numa cidade vale só para aquela cidade. O resultado soma a parte dos votos em cada grupo, com o peso do grupo.',
    },
    {
      slug: 'melhor-spot-de-radio-de-instituicao',
      name: 'Melhor Spot de Rádio de Instituição',
      who: 'Todos os spots de entidades de classe, associações e Sistema S veiculados pela plataforma em 2026.',
      how: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam em um concorrente por cidade e um no estado, de 1º de janeiro a 28 de fevereiro de 2027. O critério é a criatividade da peça.',
      winner: 'O maior resultado em cada cidade e no estado, em votações separadas: o voto dado numa cidade vale só para aquela cidade. O resultado soma a parte dos votos em cada grupo, com o peso do grupo.',
    },
    {
      slug: 'profissional-de-veiculo-do-ano',
      name: 'Profissional de Veículo do Ano',
      who: 'Todos os profissionais que atenderam as campanhas da plataforma nos veículos em 2026.',
      how: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam em um concorrente por cidade e um no estado, de 1º de janeiro a 28 de fevereiro de 2027.',
      winner: 'O maior resultado em cada cidade e no estado, em votações separadas: o voto dado numa cidade vale só para aquela cidade. O resultado soma a parte dos votos em cada grupo, com o peso do grupo.',
    },
    {
      slug: 'profissional-de-midia-do-ano',
      name: 'Profissional de Mídia do Ano',
      who: 'Todos os profissionais que planejaram ou compraram a mídia das campanhas de 2026, em agência ou empresa.',
      how: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam em um concorrente por cidade e um no estado, de 1º de janeiro a 28 de fevereiro de 2027.',
      winner: 'O maior resultado em cada cidade e no estado, em votações separadas: o voto dado numa cidade vale só para aquela cidade. O resultado soma a parte dos votos em cada grupo, com o peso do grupo.',
    },
    {
      slug: 'profissional-de-marketing-do-ano',
      name: 'Profissional de Marketing do Ano',
      who: 'Gerentes, diretores ou responsáveis pelo marketing que assinaram contrato pelo anunciante em 2026.',
      how: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam em um concorrente por cidade e um no estado, de 1º de janeiro a 28 de fevereiro de 2027.',
      winner: 'O maior resultado em cada cidade e no estado, em votações separadas: o voto dado numa cidade vale só para aquela cidade. O resultado soma a parte dos votos em cada grupo, com o peso do grupo.',
    },
    {
      slug: 'gestor-ou-empresario-com-visao-de-marketing',
      name: 'Gestor ou Empresário com Visão de Marketing',
      who: 'Quem assinou o contrato de 2026 em nome da empresa: dono, presidente, diretor ou gestor que decide o marketing do negócio.',
      how: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam em um concorrente por cidade e um no estado, de 1º de janeiro a 28 de fevereiro de 2027.',
      winner: 'O maior resultado em cada cidade e no estado, em votações separadas: o voto dado numa cidade vale só para aquela cidade. O resultado soma a parte dos votos em cada grupo, com o peso do grupo.',
    },
    {
      slug: 'campanha-do-ano',
      name: 'Campanha do Ano',
      who: 'Cases inscritos de 1º a 31 de janeiro de 2027, ligados a um contrato veiculado pela plataforma em 2026, com um número que comprove o resultado, comprovantes anexados (relatórios, prints, fotos ou vídeos) e autorização para exibir o case. A Comissão Organizadora confere esses requisitos.',
      how: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam em um case aprovado por cidade e um no estado, de 1º a 28 de fevereiro de 2027.',
      winner: 'Os três maiores resultados em cada cidade e no estado, em votações separadas: o voto dado numa cidade vale só para aquela cidade. O resultado soma a parte dos votos em cada grupo, com o peso do grupo. O 1º, o 2º e o 3º lugar são anunciados em 3 de março e premiados na noite de 10 de março.',
      submitsCase: true,
    },
  ],
  dataNote: {
    title: 'As outras 18 categorias saem dos dados',
    text: 'Dezesseis categorias, inclusive as cinco de música, são apuradas com os indicadores da plataforma e da auditoria de veiculação, com 1º, 2º e 3º lugar em cada cidade e no estado. Duas, Partner com Melhor Estratégia de Mídia e Melhor Atendimento Ummix Ads, somam os dados da plataforma (50%) e a nota dos clientes que fizeram campanha em 2026 (50%). Nessas categorias não há votação aberta nem inscrição.',
  },
  voters: {
    title: 'Quem vota',
    groups: [
      { weight: '50%', name: 'Usuários da Ummix Ads', text: 'Qualquer pessoa com conta na plataforma, criada em qualquer data. Quem quiser votar cria a conta na hora, sem custo. Cada conta tem um voto por categoria em cada cidade e no estado.' },
      { weight: '50%', name: 'Júri convidado', text: 'Publicitários e profissionais convidados pela Comissão Organizadora. Em caso de empate, vence quem teve mais votos do júri.' },
    ],
  },
}

export const CITIES_NOTE = 'Praças desta edição: Anápolis, Aparecida de Goiânia, Goiânia, Jataí, Quirinópolis e Rio Verde, com vencedores em cada cidade e no estado de Goiás.'

// Calendar of decision D-21 (Edy, #5825, 22/12), the same of the regulation.
export const CALENDAR = {
  kicker: 'Calendário',
  title: 'As datas do prêmio',
  description: 'A Comissão Organizadora pode ajustar as datas, avisando os participantes nesta página.',
  steps: [
    { start: '2027-01-01', end: '2027-02-28', date: '1º de janeiro a 28 de fevereiro de 2027', title: 'Votação', text: 'Usuários da Ummix Ads e júri convidado votam em sete categorias, na plataforma Ummix Ads.' },
    { start: '2027-01-01', end: '2027-01-31', date: '1º a 31 de janeiro de 2027', title: 'Inscrição de case', text: 'O anunciante inscreve o case da Campanha do Ano, com a conta da empresa na plataforma Ummix Ads.' },
    { start: '2027-01-04', end: '2027-01-04', date: '4 de janeiro de 2027', title: 'Lançamento oficial', text: 'Lançamento oficial do Ummix Awards 2027.' },
    { start: '2027-02-01', end: '2027-02-28', date: '1º a 28 de fevereiro de 2027', title: 'Votação da Campanha do Ano', text: 'Os cases aprovados entram na votação.' },
    { start: '2027-03-03', end: '2027-03-03', date: '3 de março de 2027', title: 'Anúncio dos vencedores', text: 'Os vencedores das categorias por votação são anunciados.' },
    { start: '2027-03-10', end: '2027-03-10', date: '10 de março de 2027', title: 'Noite de premiação', text: 'Entrega dos troféus aos vencedores, na data em que a Ummix Ads completa 2 anos.' },
  ],
}

// Q-01: texto do regulamento a confirmar com Edy/Flora
// Dates follow the regulation of 21/12. Item 4.6 leaves out the publication date of the data categories (Q-02):
// the regulation says January 1st, but the page has no such content yet.
export const REGULATION = {
  kicker: 'Regulamento',
  title: 'Regulamento do Ummix Awards 2027',
  version: 'Versão de 21 de dezembro de 2026',
  sections: [
    {
      id: 'reg-1',
      title: '1. O prêmio',
      intro: 'O Ummix Awards 2027 reconhece os anunciantes, as campanhas, os veículos, os profissionais e os artistas que se destacaram no rádio e na TV em 2026, a partir dos dados da plataforma Ummix Ads. Os vencedores, municipais e estaduais, são premiados numa noite de premiação, em 10 de março de 2027, data em que a Ummix Ads completa 2 anos.',
      items: [
        '1.1. Organização: Ummix Ads, por meio da Comissão Organizadora formada pela sua equipe.',
        '1.2. Ano-base: campanhas veiculadas por meio da plataforma Ummix Ads de 1º de janeiro a 31 de dezembro de 2026.',
        '1.3. Participação: automática. Todos que anunciaram pela plataforma no ano-base concorrem, sem taxa, sem inscrição e sem indicação; nas categorias de música, todos os artistas e músicas tocados nas rádios monitoradas (item 4.7). A única inscrição é a do case da Campanha do Ano (item 2.3).',
        '1.4. Calendário: a página do prêmio entra no ar em 1º de janeiro de 2027, já com a votação e as inscrições de case abertas; o lançamento oficial é em 4 de janeiro. As inscrições de case vão até 31 de janeiro. A votação vai até 28 de fevereiro, na plataforma Ummix Ads; na Campanha do Ano, ela abre em 1º de fevereiro. Os vencedores são anunciados em 3 de março, e a noite de premiação é em 10 de março de 2027. A Comissão Organizadora pode ajustar as datas, avisando os participantes pela página do prêmio.',
      ],
    },
    {
      id: 'reg-2',
      title: '2. Quem participa',
      intro: 'Participam automaticamente todos os que compraram, planejaram ou veicularam mídia pela Ummix Ads no ano-base, os profissionais que estão nesses contratos e, nas categorias de música, os artistas e músicas tocados nas rádios monitoradas. Não há indicação.',
      table: {
        caption: 'Públicos do prêmio',
        headers: ['Público', 'Quem é'],
        rows: [
          ['Anunciante', 'Empresa que teve campanha veiculada pela plataforma, direto ou por agência'],
          ['Agência', 'Agência de publicidade que planejou ou comprou campanhas pela plataforma'],
          ['Partner', 'Parceiro que trouxe anunciantes para a Ummix Ads'],
          ['Música', 'Artistas e músicas tocados nas rádios das praças da plataforma'],
          ['Instituição', 'Entidade de classe, associação ou Sistema S que veiculou campanha pela plataforma'],
          ['Veículo de rádio', 'Emissora de rádio que veiculou campanhas compradas pela plataforma'],
          ['Veículo de TV', 'Emissora de TV que veiculou campanhas compradas pela plataforma'],
          ['Profissionais', 'Quem está nos contratos de 2026: quem assinou pelo anunciante, quem planejou ou comprou a mídia e quem atendeu no veículo'],
          ['Equipe Ummix Ads', 'Executivos de contas e sócios licenciados que atenderam os contratos da plataforma'],
        ],
      },
      items: [
        '2.1. Participação automática: quem estiver no ano-base já concorre em todas as categorias do seu público, sem precisar se inscrever.',
        '2.2. Sem exclusão: todos que anunciaram pela plataforma no ano-base concorrem. Não há opção de recusar a participação.',
        '2.3. Campanha do Ano: é a única categoria com inscrição. O anunciante inscreve, pela plataforma Ummix Ads, um case ligado a um contrato veiculado pela plataforma no ano-base, contando como a campanha contribuiu para o resultado do negócio. As inscrições vão de 1º a 31 de janeiro de 2027, e os cases aprovados são votados de 1º a 28 de fevereiro.',
        '2.4. Case: a Ummix Ads anexa ao case os dados da campanha do contrato vinculado. O inscrito conta o case (objetivo, o que foi feito e o que mudou no negócio), informa o número próprio que comprova o resultado (vendas, leads, ligações, movimento) e escreve uma frase de depoimento.',
        '2.5. Peças e profissionais: concorrem automaticamente todas as peças (spots e VTs) veiculadas pela plataforma no ano-base e os profissionais que estão nos contratos: quem assinou pelo anunciante, quem planejou ou comprou a mídia na agência ou na empresa e quem atendeu a campanha no veículo.',
        '2.6. Conflito de interesse: empresas em que sócios ou licenciados da Ummix Ads tenham participação, e os próprios sócios e licenciados, concorrem apenas nas categorias apuradas por dados. Vale a situação em 1º de janeiro de 2027, quando a votação abre: quem já deixou a sociedade ou a licença concorre normalmente. A exceção é a categoria Melhor Atendimento Ummix Ads, feita para a equipe e os licenciados. Integrantes da Comissão Organizadora não votam.',
      ],
    },
    {
      id: 'reg-3',
      title: '3. Níveis de premiação',
      intro: 'A edição 2027 tem vencedores municipais e estaduais e, nas categorias de música, também nacionais.',
      items: [
        '3.1. Municipal: cada praça da Ummix Ads tem seus vencedores. As praças do ano-base são Anápolis, Aparecida de Goiânia, Goiânia, Jataí, Quirinópolis e Rio Verde. Nas categorias de música, entra também São Paulo capital.',
        '3.2. Estadual: reúne todas as praças de cada estado e escolhe o destaque do estado em cada categoria. Nesta edição, o nível estadual é Goiás e, nas categorias de música, também São Paulo.',
        '3.2.1. Nacional: reúne todas as praças e estados em que a Ummix Ads atua e escolhe o destaque nacional. Nesta edição, há troféu nacional só nas categorias de música, que juntam Goiás e São Paulo. Nas demais categorias, todas as praças da disputa são de Goiás, e o prêmio vai até o nível estadual; o nacional entra quando houver praças de mais de um estado, e cresce a cada ano, junto com a plataforma.',
        '3.3. Sem mínimo de concorrentes: toda praça tem seus vencedores, mesmo com poucos concorrentes.',
        '3.4. Categorias por votação: também têm vencedor em cada cidade e no estado, inclusive a Campanha do Ano. A votação é separada por nível: há uma votação em cada cidade, uma no estado e, quando houver, uma nacional. Qualquer usuário pode votar em todas, mas o voto dado numa cidade vale só para aquela cidade, e o voto estadual vale só para o estado. Quem concorre em várias cidades precisa ser votado em cada uma. Assim, cada praça tem os seus campeões, decididos por quem votou naquela praça.',
      ],
    },
    {
      id: 'reg-4',
      title: '4. Categorias e critérios',
      intro: 'São 26 categorias. Dezesseis são apuradas pelos dados da plataforma; oito são decididas pelo júri misto, formado pelos usuários da Ummix Ads e pelo júri convidado (item 5); e duas, Melhor Atendimento Ummix Ads e Partner com Melhor Estratégia de Mídia, somam dados da plataforma (50%) e a nota dos clientes que fizeram campanha pela plataforma em 2026 (50%).',
      items: [
        '4.1. Índice de Estratégia de Mídia (IEM): nota de 0 a 100 que usa os indicadores do relatório de resultados da Ummix Ads. Todos são proporcionais ao tamanho da campanha: uma campanha pequena e bem planejada pode superar uma grande. Pesos: CPM qualificado, o custo por mil impressões no público-alvo (35%, quanto menor, maior a nota); TRP, o alcance no público-alvo multiplicado pela frequência (30%); alcance do público-alvo, o percentual das pessoas com o perfil que a campanha atingiu (25%); e GRP, o alcance no mercado multiplicado pela frequência (10%). A entrega acima do comprado e as inserções dentro da faixa contratada não entram no IEM, porque dependem da plataforma e do veículo, não da estratégia do anunciante. A pontualidade é avaliada nas categorias Rádio e TV com Melhor Entrega. Alcance acima de 100% no relatório conta como 100%. Cada critério é comparado apenas entre concorrentes do mesmo meio (rádio ou TV) e do mesmo nível (praça ou estado). Valores em reais nunca são divulgados.',
        '4.2. Proteção dos indicadores: só vale o resultado realizado e auditado, nunca o planejado. A frequência conta até o teto recomendado pela plataforma. O público-alvo é o definido no planejamento, antes da veiculação, e precisa ter pelo menos 5% das pessoas da praça. A Comissão Organizadora desclassifica campanhas com sinais de terem sido montadas só para melhorar os indicadores do prêmio.',
        '4.3. Categorias: a tabela abaixo lista as 26 categorias, com o público, o critério e a forma de decisão.',
        '4.4. Volume mínimo: veículos concorrem a partir de 2 campanhas no ano-base. Nesta edição, agências e partners concorrem a partir de 1 campanha.',
        '4.5. Nota mínima: nesta edição, não há nota mínima: cada categoria por dados premia os três primeiros colocados de cada cidade e do estado, mesmo com poucos concorrentes.',
        '4.6. Resultado das categorias por dados: o ranking pelas métricas é divulgado na página do prêmio, com 1º, 2º e 3º lugar em cada cidade e no estado. Os números das campanhas não são divulgados, só as posições. O 1º lugar recebe o troféu (item 6). Cada anunciante concorre nas cidades da segmentação (geolocalização) definida no contrato, desde que a campanha tenha tido pelo menos uma rádio ou TV no ar que alcance aquela cidade. As emissoras de Goiânia alcançam também Aparecida de Goiânia.',
        '4.7. Música: quatro das cinco categorias de música são apuradas pelo público único (a Música com Maior Público por Execução usa a média de pessoas alcançadas a cada execução), isto é, o número de pessoas diferentes que ouviram a música, medido pela plataforma a partir das execuções nas rádios monitoradas de cada praça em 2026. Concorrem automaticamente todos os artistas e músicas, sem inscrição e sem necessidade de ser cliente. Na Música Revelação, vale a data de lançamento da música nas plataformas digitais. No Artista Revelação, concorre quem não teve nenhuma música tocada nas rádios monitoradas antes de 2026 e lançou a primeira música a partir de 1º de janeiro de 2025, pela data de lançamento nas plataformas digitais. Os vencedores recebem troféu e selo digital.',
        '4.8. Empate: vence quem tiver mais campanhas no ano-base. Se ainda houver empate, a Comissão Organizadora decide.',
      ],
      table: {
        caption: 'As 26 categorias',
        headers: ['Público', 'Categoria', 'Critério', 'Decisão'],
        rows: [
          ['Anunciante', 'Campanha do Ano', 'Melhor resultado de negócio comprovado no case inscrito, ligado a um contrato da plataforma. Premia 1º, 2º e 3º lugar', 'Júri misto'],
          ['Anunciante', 'Anunciante com Melhor Estratégia de Mídia', 'Maior Índice de Estratégia de Mídia (IEM)', 'Dados'],
          ['Anunciante', 'Anunciante Revelação', 'Maior IEM entre quem anunciou em rádio ou TV pela primeira vez em 2026', 'Dados'],
          ['Anunciante', 'Anunciante Presença', 'Maior período de exposição ao público: mais dias com a marca no ar em 2026', 'Dados'],
          ['Anunciante e agência', 'Melhor Spot de Rádio', 'Criatividade da peça', 'Júri misto'],
          ['Anunciante e agência', 'Melhor VT', 'Criatividade da peça', 'Júri misto'],
          ['Agência', 'Agência com Melhor Estratégia de Mídia', 'Maior IEM médio das campanhas', 'Dados'],
          ['Partner', 'Partner com Melhor Estratégia de Mídia', 'IEM médio das campanhas dos anunciantes que trouxe (50%) e voto desses anunciantes (50%)', 'Dados e voto dos clientes'],
          ['Instituição', 'Instituição com Melhor Estratégia de Mídia', 'Maior IEM entre entidades de classe, associações e Sistema S', 'Dados'],
          ['Música', 'Música do Ano no Rádio', 'Maior público único: mais pessoas diferentes que ouviram a música nas rádios em 2026', 'Dados'],
          ['Música', 'Artista do Ano no Rádio', 'Maior público único somando todas as músicas do artista tocadas em 2026', 'Dados'],
          ['Música', 'Música com Maior Público por Execução', 'Mais pessoas alcançadas, em média, cada vez que a música tocou', 'Dados'],
          ['Música', 'Música Revelação no Rádio', 'Maior público único entre as músicas lançadas em 2026', 'Dados'],
          ['Música', 'Artista Revelação no Rádio', 'Maior público único entre os artistas que estrearam nas rádios em 2026', 'Dados'],
          ['Instituição', 'Melhor Spot de Rádio de Instituição', 'Criatividade da peça de entidades de classe, associações e Sistema S', 'Júri misto'],
          ['Veículo de rádio', 'Rádio do Ano', 'Média, com pesos iguais, de entrega, atendimento e aceite das propostas enviadas à emissora', 'Dados'],
          ['Veículo de rádio', 'Rádio com Melhor Entrega', 'Maior percentual de inserções irradiadas dentro da faixa contratada, pela auditoria de veiculação', 'Dados'],
          ['Veículo de rádio', 'Rádio com Melhor Atendimento', 'Rapidez de resposta e taxa de pedidos respondidos em até 7 dias', 'Dados'],
          ['Veículo de TV', 'TV do Ano', 'Média, com pesos iguais, de entrega, atendimento e aceite das propostas enviadas à emissora', 'Dados'],
          ['Veículo de TV', 'TV com Melhor Entrega', 'Maior percentual de inserções exibidas dentro da faixa contratada, pela auditoria de veiculação', 'Dados'],
          ['Veículo de TV', 'TV com Melhor Atendimento', 'Rapidez de resposta e taxa de pedidos respondidos em até 7 dias', 'Dados'],
          ['Profissionais', 'Profissional de Veículo do Ano', 'Quem atendeu as campanhas no veículo', 'Júri misto'],
          ['Profissionais', 'Profissional de Mídia do Ano', 'Quem planejou ou comprou a mídia, em agência ou empresa', 'Júri misto'],
          ['Profissionais', 'Profissional de Marketing do Ano', 'Gerente, diretor ou responsável pelo marketing que assinou o contrato pelo anunciante', 'Júri misto'],
          ['Profissionais', 'Gestor ou Empresário com Visão de Marketing', 'Quem assinou o contrato em nome da empresa e decide o marketing do negócio', 'Júri misto'],
          ['Equipe Ummix Ads', 'Melhor Atendimento Ummix Ads', 'Quem atendeu os contratos de 2026 pela Ummix Ads: carteira e renovação (50%) e voto dos próprios clientes, contando a nota já dada no formulário de cashback (50%)', 'Dados e voto dos clientes'],
        ],
      },
    },
    {
      id: 'reg-5',
      title: '5. Júri misto e votação',
      intro: 'Oito categorias são decididas por um júri misto, formado pelos usuários da Ummix Ads e por um júri convidado, com votação online na plataforma Ummix Ads de 1º de janeiro a 28 de fevereiro de 2027 (na Campanha do Ano, de 1º a 28 de fevereiro). Há vencedor em cada cidade e no estado; na Campanha do Ano, com 1º, 2º e 3º lugar em cada nível.',
      items: [
        '5.1. Concorrentes: nas categorias de peças, todas as peças veiculadas pela plataforma no ano-base; na de instituição, as peças de entidades de classe, associações e Sistema S. Nas de profissionais, todos os que estão nos contratos (item 2.5). Todos aparecem na página do prêmio, em ordem alfabética. Na Campanha do Ano, concorrem os cases inscritos (item 2.3) que cumprirem os requisitos mínimos conferidos pela Comissão Organizadora: contrato vinculado, número que comprove o resultado, comprovantes anexados e autorização de exibição.',
        '5.2. Votação: de 1º de janeiro a 28 de fevereiro de 2027, os dois grupos do item 5.3 escolhem, em cada categoria, o melhor entre os concorrentes. Na Campanha do Ano, a votação vai de 1º a 28 de fevereiro, com os cases inscritos em janeiro que cumprirem os requisitos mínimos. Os vencedores são anunciados em 3 de março de 2027 e premiados no evento de 10 de março; na Campanha do Ano, são anunciados o 1º, o 2º e o 3º lugar.',
        '5.3. Composição e peso dos votos: usuários da Ummix Ads, isto é, qualquer pessoa com conta na plataforma, criada em qualquer data, mesmo sem ter veiculado (50%); e júri convidado, formado por publicitários e profissionais convidados pela Comissão Organizadora (50%). Quem quiser votar cria a conta na hora, sem custo.',
        '5.4. Como se vota: a pessoa entra na categoria, ouve ou assiste às peças, lê os cases e vota em um concorrente, o que considera o melhor, ali mesmo. Não há nota: cada voto vale um voto.',
        '5.5. Resultado: em cada grupo, contam-se os votos de cada concorrente. O resultado é a parte dos votos que o concorrente recebeu em cada grupo, multiplicada pelo peso do grupo. Exemplo: quem recebe 40% dos votos dos usuários e 20% dos votos do júri fica com 30% (metade de 40% + metade de 20%). Assim, ninguém ganha só pelo voto dos usuários ou só pelo do júri. Vence o maior resultado; na Campanha do Ano, os três maiores ficam em 1º, 2º e 3º lugar. Empate: vence quem teve mais votos do júri convidado; se o empate continuar, a Comissão Organizadora decide.',
        '5.6. Impedimentos: ninguém vota em campanha, peça ou profissional da própria empresa. Esses votos são descartados automaticamente.',
        '5.7. Um voto por pessoa: todos votam em todas as categorias por votação, de qualquer cidade. Para votar ou inscrever um case, a pessoa entra na plataforma com a sua conta da Ummix Ads; quem ainda não tem conta cria na hora, sem custo. Cada conta vota uma vez em cada categoria e em cada nível (cidade e estado), como no item 3.4.',
      ],
    },
    {
      id: 'reg-6',
      title: '6. Premiação, uso de dados e disposições gerais',
      intro: 'Os vencedores recebem troféu, selo digital e 1% a mais sobre as campanhas de 2027 (item 6.2). Os vencedores municipais e estaduais são convidados para receber o troféu na noite de premiação de 10 de março de 2027. Local e convidados do evento são definidos e comunicados pela Comissão Organizadora.',
      items: [
        '6.1. Vencedores: troféu Ummix Awards 2027 e selo digital "Vencedor Ummix Awards 2027", com a categoria e o nível (cidade ou estado), para uso livre na comunicação do vencedor.',
        '6.2. 1% a mais em 2027: em todas as campanhas contratadas pela plataforma Ummix Ads durante o ano de 2027, cada vencedor, municipal ou estadual, recebe 1 ponto percentual a mais sobre o valor da campanha, nas mesmas regras do cashback da Ummix Ads (pagamento até o vencimento e resgate em até 90 dias). Anunciantes, agências e instituições vencedores e os vencedores das categorias de profissionais de mídia e de marketing e de gestores e empresários passam de 1% para 2% de cashback. Partners vencedores da categoria Partner com Melhor Estratégia de Mídia, que recebem em dinheiro, passam de 24,5% para 25,5%. Quando um anunciante trazido por um partner vence, o ponto a mais vai para o anunciante, e o partner aparece com ele na página e na premiação. Veículos de rádio e TV vencedores recebem 1 ponto percentual a mais no repasse das campanhas veiculadas por eles. O vencedor de Profissional de Veículo do Ano passa a receber 1% de cashback sobre as campanhas da plataforma no seu veículo, com ciência da emissora. O vencedor de Melhor Atendimento Ummix Ads recebe 1 ponto percentual a mais na sua comissão ou no seu repasse sobre as campanhas que atender em 2027. Vencer em mais de uma categoria ou nível não acumula: o bônus é de 1 ponto por vencedor. A soma dos bônus num mesmo contrato tem teto de 5% do valor da campanha. Se passar disso, os 5% são divididos proporcionalmente entre quem tem direito: se 7 vencedores têm 1% cada (7%), cada um recebe 5 ÷ 7, cerca de 0,71%. Exemplo: a cada R$ 50 mil em campanhas, o cashback de um anunciante vencedor passa de R$ 500 para R$ 1.000. O potencial de R$ 60 mil em bônus é uma estimativa da Comissão Organizadora, feita com base no volume de campanhas previsto para 2027, e serve para dimensionar o prêmio. Não há limite para o total distribuído: cada vencedor recebe o seu bônus nas condições deste item.',
        '6.3. 2º e 3º lugares: nas categorias por dados, o 2º e o 3º lugar de cada cidade e do estado recebem certificado digital e selo "Ummix Awards 2027", com a posição e a categoria.',
        '6.4. Homenagem Ummix Ads: além dos vencedores, a Ummix Ads homenageia pessoas que, no entendimento da Comissão Organizadora, foram relevantes para a comunicação, o rádio, a TV ou a publicidade. A homenagem não é uma categoria: não há disputa, votação nem inscrição, nem 2º e 3º lugar. Nesta edição, há homenageados estaduais e nacionais, nos níveis do item 3; para escolher o homenageado estadual, a Comissão Organizadora pode ouvir entidades da comunicação do estado. Os nomes são anunciados assim que confirmados, e os homenageados recebem a homenagem na noite de premiação de 10 de março de 2027. A homenagem não dá direito ao 1% a mais do item 6.2.',
        '6.5. Sigilo dos dados: os dados das campanhas são usados apenas para a apuração. A página do prêmio e a divulgação mostram só as posições (1º, 2º e 3º lugar), nunca os números das campanhas nem os valores investidos. Nas categorias por votação, as peças, os cases e os nomes dos profissionais concorrentes aparecem na página do prêmio e na plataforma durante a votação.',
        '6.6. Autorização de uso: quem anunciou pela plataforma no ano-base autoriza a Ummix Ads a exibir as suas peças, o seu nome e a sua marca na página e na divulgação do prêmio. Ao inscrever um case, o anunciante autoriza também a exibição do case.',
        '6.7. Dados pessoais: o tratamento de dados segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).',
        '6.8. Contato e casos omissos: dúvidas e pedidos são feitos pelo formulário "Fale com a organização", nesta página. Casos não previstos neste regulamento e dúvidas sobre como aplicá-lo são decididos pela Comissão Organizadora, sem recurso. Essas decisões resolvem o caso em questão, seguindo o espírito deste regulamento, e não mudam as regras já publicadas. Quando uma decisão valer para todos os concorrentes, ela é divulgada na página do prêmio.',
      ],
    },
  ],
}

export const AWARDS = {
  kicker: 'Premiação',
  title: 'O que os vencedores recebem',
  description: 'Todos os vencedores, de cada cidade e do estado, são convidados para a noite de premiação, em 10 de março de 2027, data em que a Ummix Ads completa 2 anos.',
  items: [
    { title: 'Troféu e selo digital', text: 'Troféu Ummix Awards 2027 e selo digital "Vencedor Ummix Awards 2027", com a categoria e o nível (cidade ou estado), para usar à vontade na comunicação.' },
    { title: 'Potencial de R$ 60 mil em cashback', text: 'Cada vencedor ganha 1 ponto percentual a mais nas campanhas que fizer pela plataforma ao longo de 2027. Anunciantes, agências, instituições e profissionais passam de 1% para 2% de cashback; partners, de 24,5% para 25,5%; veículos vencedores recebem 1% a mais no repasse; e o Profissional de Veículo do Ano ganha 1% de cashback. Vale para vencedores municipais e estaduais, respeitado o teto de 5% de bônus por contrato (item 6.2). O valor é uma estimativa feita com base no volume de campanhas previsto para o ano, não um limite.' },
    { title: '2º e 3º lugares', text: 'Nas categorias por dados, o 2º e o 3º lugar de cada cidade e do estado recebem certificado digital e selo "Ummix Awards 2027", com a posição e a categoria.' },
    { title: 'Homenagem Ummix Ads', text: 'Na mesma noite, a Ummix Ads homenageia pessoas que marcaram a comunicação, o rádio, a TV e a publicidade. Não há disputa nem votação: os nomes são anunciados assim que confirmados.' },
  ],
  privacy: {
    title: 'Seus dados ficam protegidos',
    text: 'A página mostra as posições, nunca os números das campanhas. Valores investidos nunca são divulgados.',
  },
  caseCta: {
    title: 'Tem um resultado para contar?',
    text: 'Inscreva o case da sua campanha até 31 de janeiro de 2027.',
  },
}

export const CONTACT = {
  kicker: 'Contato',
  title: 'Fale com a organização',
  description: 'Dúvidas e pedidos sobre o prêmio. A Comissão Organizadora responde pelo e-mail informado.',
  fields: {
    name: 'Nome',
    email: 'E-mail',
    company: 'Empresa (opcional)',
    subject: 'Assunto',
    subjectPlaceholder: 'Escolha',
    message: 'Mensagem',
    honeypot: 'Deixe este campo vazio',
  },
  subjects: ['Inscrição', 'Votação', 'Evento de premiação', 'Outro'],
  submit: 'Enviar mensagem',
  submitting: 'Enviando…',
  successTitle: 'Mensagem enviada',
  successText: 'A Comissão Organizadora responde pelo e-mail informado.',
  sendAnother: 'Enviar outra mensagem',
  error: 'Não foi possível enviar sua mensagem agora. Tente novamente em instantes.',
}

export const FOOTER_NOTE = `${EVENT.name}. Organização: ${EVENT.organizer}.`
