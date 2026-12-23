// Texts of the Ummix Awards 2027 landing (spec 035, RF-01): award site approved by Edy (#5825, 23/12/2026),
// with "site do prêmio" as "página do prêmio" and the voting on the Ummix Ads platform.
// Contestants come from the API (contestants.js) and results from a file uploaded on January 1st (results.js).
// `**text**` is shown in bold (RichText.jsx).
import { ALL_CATEGORIES, CATEGORIES, DECISIONS, SHOW_MUSIC } from './categories.js'

const TOTAL = CATEGORIES.length
const TOTAL_BY_DATA = CATEGORIES.filter(({ decision }) => decision === 'data').length

export const NAVIGATION = [
  { href: '#inicio', label: 'Início', view: 'home' },
  { href: '#categorias', label: 'Categorias', view: 'categories' },
  { href: '#regulamento', label: 'Regulamento', view: 'regulation' },
]

export const ACTIONS = {
  vote: 'Votar',
  submitCase: 'Inscrever case',
  submitCaseLink: 'Inscrever case →',
  login: 'Entrar',
  seeCategories: `Ver as ${TOTAL} categorias`,
  readRegulation: 'Ler o regulamento',
  contact: 'Fale com a organização',
  pageNavigation: 'Seções',
  skipToContent: 'Pular para o conteúdo',
  home: 'Ummix Awards 2027, início',
  edition: 'Awards 2027',
}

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
  title: 'Ummix Awards 2027',
  lead: `O prêmio de quem fez o rádio e a TV darem resultado em 2026: anunciantes, agências, partners, instituições, emissoras${SHOW_MUSIC ? ', profissionais e artistas' : ' e profissionais'}.`,
  event: 'Evento de premiação em 10 de março de 2027, data dos 2 anos da Ummix Ads',
  prize: { value: 'R$ 60 mil', text: 'de potencial em cashback para os vencedores em 2027' },
}

// Totals given by Edy (22/12/2026).
export const FACTS = [
  { value: '26', label: 'campanhas de rádio e TV veiculadas pela plataforma em 2026' },
  { value: '11,8', unit: 'mi', label: 'impressões no público-alvo das campanhas' },
  { value: '17,7', unit: 'mil', label: 'pessoas do público-alvo alcançadas, em média, por campanha' },
  { value: '33', label: 'emissoras de rádio e TV concorrendo' },
  { value: '61', label: 'profissionais concorrendo: de veículo, de mídia, de marketing, gestores e empresários' },
  { value: '54', label: 'spots e VTs concorrendo' },
  { value: String(TOTAL), label: 'categorias, com vencedores por cidade e no estado' },
  { value: 'R$ 60', unit: 'mil', label: 'de potencial em cashback para os vencedores em 2027' },
]

export const HOME = {
  competitors: {
    title: 'Quem concorre',
    text: `Concorrem as empresas, as peças, os veículos e os profissionais que estão nos contratos de 2026${SHOW_MUSIC ? ' e as músicas tocadas nas rádios das praças' : ''}. Nas categorias por dados, o resultado sai em 1º de janeiro, com 1º, 2º e 3º lugar; nas por votação, aparecem todos os concorrentes.`,
    cards: [
      { count: String(TOTAL_BY_DATA), unit: 'categorias', title: 'Por dados', text: 'Apuradas com os indicadores da plataforma e da auditoria de veiculação. O resultado entra na página em 1º de janeiro, com 1º, 2º e 3º lugar em cada cidade e no estado.', link: 'Ver os resultados →', highlight: true },
      { count: '7', unit: 'categorias', title: 'Por votação', text: 'Todos os spots, VTs e profissionais dos contratos de 2026 concorrem. Os usuários da Ummix Ads e o júri convidado votam de 1º de janeiro a 28 de fevereiro.', link: 'Ver as categorias →' },
      { count: '2', unit: 'categorias', title: 'Por dados e voto dos clientes', text: 'Partner com Melhor Estratégia de Mídia e Melhor Atendimento Ummix Ads: metade da nota vem dos dados da plataforma e metade do voto de quem anunciou com cada concorrente em 2026.', link: 'Ver as categorias →' },
      { count: '1', unit: 'categoria', title: 'Por inscrição de case', text: 'Campanha do Ano: o anunciante inscreve um case ligado a um contrato da plataforma. Os cases que cumprirem os requisitos mínimos vão para a votação. O 1º, o 2º e o 3º lugar são anunciados em 3 de março e premiados no evento de 10 de março.', submitsCase: true },
    ],
  },
  levels: {
    title: 'Vencedores em cada cidade e em cada estado',
    text: `Cada praça tem seus vencedores, mesmo com poucos concorrentes. O nível estadual escolhe o destaque de cada estado.${SHOW_MUSIC ? ' Na música, que inclui São Paulo, há também um campeão nacional.' : ''}`,
    city: 'Cidade',
    cities: ['Anápolis', 'Aparecida de Goiânia', 'Goiânia', 'Jataí', 'Quirinópolis', 'Rio Verde'],
    items: [
      { name: 'Estado', text: `Goiás: todas as praças juntas.${SHOW_MUSIC ? ' Nas categorias de música, também São Paulo.' : ''}` },
      {
        name: 'Nacional',
        text: SHOW_MUSIC
          ? 'Todas as praças e estados em que a Ummix Ads atua. Nesta edição, só nas categorias de música, que juntam Goiás e São Paulo. Nas demais, o nacional entra quando houver praças de mais de um estado na disputa.'
          : 'Todas as praças e estados em que a Ummix Ads atua. O nacional entra quando houver praças de mais de um estado na disputa.',
      },
    ],
  },
  voters: {
    title: 'Quem vota nas categorias de júri',
    text: 'Oito categorias são decididas por votação, de 1º de janeiro a 28 de fevereiro (na Campanha do Ano, de 1º a 28 de fevereiro), entre todos os concorrentes de cada uma. Cada pessoa vota em um concorrente, o que considera o melhor. Metade do resultado vem dos votos dos usuários da plataforma e metade dos votos do júri convidado.',
    groups: [
      { weight: '50%', name: 'Usuários da Ummix Ads', text: 'Qualquer pessoa com conta na plataforma, criada em qualquer data. Quem quiser votar cria a conta na hora, sem custo. Um voto por categoria, no concorrente que considera o melhor.' },
      { weight: '50%', name: 'Júri convidado', text: 'Publicitários e profissionais convidados pela Comissão Organizadora. Um voto por categoria, no concorrente que considera o melhor.' },
    ],
  },
  caseBand: 'Tem um resultado para contar? Inscreva o case da sua campanha até 31 de janeiro.',
}

// Calendar of decision D-21 (Edy, #5825, 22/12). `start` and `end` only decide which step is marked as current.
export const CALENDAR = {
  title: 'Calendário',
  text: 'O site abre em 1º de janeiro, já com a votação e as inscrições de case. Qualquer ajuste é avisado aqui.',
  current: 'Agora',
  steps: [
    { start: '2027-01-01', end: '2027-01-03', date: '1º de janeiro', text: 'Site no ar: resultado das categorias por dados, abertura da votação e das inscrições de case (até 31 de janeiro)' },
    { start: '2027-01-04', end: '2027-01-31', date: '4 de janeiro', text: 'Lançamento oficial do prêmio' },
    { start: '2027-02-01', end: '2027-02-28', date: '1º a 28 de fevereiro', text: 'Votação nos cases da Campanha do Ano, inscritos em janeiro. No dia 28 termina toda a votação' },
    { start: '2027-03-01', end: '2027-03-03', date: '3 de março', text: 'Anúncio dos vencedores' },
    { start: '2027-03-04', end: '2027-03-10', date: '10 de março', text: 'Evento de premiação, nos 2 anos da Ummix Ads' },
  ],
}

export const DELIVERY = {
  title: 'Como é a entrega',
  text: 'Todos os vencedores, de cada cidade e do estado, são convidados para a noite de premiação. Na mesma noite, a Ummix Ads presta a **Homenagem Ummix Ads** a pessoas que marcaram a comunicação, o rádio, a TV e a publicidade, no estado e no país. Não há disputa nem votação: os homenageados são anunciados assim que confirmados e recebem a homenagem na noite do evento.',
  cards: [
    { headline: 'Cidade e estado', title: 'Noite de premiação', text: 'Os vencedores municipais e estaduais recebem o troféu numa noite de premiação, em 10 de março de 2027.' },
    { headline: '10 de março', title: '2 anos da Ummix Ads', text: 'A noite de premiação acontece em 10 de março de 2027. A data foi escolhida por ser o dia em que a Ummix Ads completa 2 anos: a premiação celebra quem construiu esse caminho com a plataforma.', highlight: true },
    { headline: 'Votação', title: 'Usuários e júri convidado', text: 'Os usuários da plataforma (50%) e o júri convidado (50%) votam em todos os concorrentes de cada categoria, de 1º de janeiro a 28 de fevereiro.' },
  ],
}

export const PRIZES = {
  title: 'Premiação',
  items: [
    { title: 'Vencedores', text: 'Troféu Ummix Awards 2027 e selo digital "Vencedor Ummix Awards 2027", com a categoria e o nível (cidade ou estado), para usar à vontade na comunicação.' },
    { title: 'Potencial de R$ 60 mil em cashback', text: 'Cada vencedor ganha 1 ponto percentual a mais nas campanhas que fizer pela plataforma ao longo de 2027. Anunciantes, agências, instituições e profissionais passam de 1% para 2% de cashback; partners, de 24,5% para 25,5%; veículos vencedores recebem 1% a mais no repasse; e o Profissional de Veículo do Ano ganha 1% de cashback. Vale para vencedores municipais e estaduais. O valor é uma estimativa feita com base no volume de campanhas previsto para o ano e não é um limite: todo vencedor recebe o seu bônus, mesmo que o total passe disso, respeitado o teto de 5% de bônus por contrato (item 6.2).' },
    { title: '2º e 3º lugares', text: 'Nas categorias por dados, o 2º e o 3º lugar de cada cidade e do estado recebem certificado digital e selo "Ummix Awards 2027", com a posição e a categoria.' },
    { title: 'Seus dados ficam protegidos', text: 'O site mostra as posições, nunca os números das campanhas. Valores investidos nunca são divulgados.' },
  ],
}

export const CATEGORY_LIST = {
  title: `As ${TOTAL} categorias`,
  text: `${SHOW_MUSIC ? 'Dezesseis' : 'Onze'} são apuradas pelos dados da plataforma e premiadas em cada cidade e em cada estado. Oito são decididas por votação, com uma votação separada em cada cidade e no estado. E duas, Melhor Atendimento Ummix Ads e Partner com Melhor Estratégia de Mídia, somam dados da plataforma e a nota de quem fez campanha em 2026. Abra uma categoria para ver quem concorre e votar.`,
  filters: { audience: 'Filtrar por público', decision: 'Filtrar por forma de decisão', level: 'Filtrar por nível' },
  allAudiences: 'Todos',
  allDecisions: 'Todas',
  allLevels: 'Todos os níveis',
  levelHint: (level) => `Ao abrir uma categoria, você vê quem concorre em ${level}.`,
  total: (count) => (count === 1 ? '1 categoria' : `${count} categorias`),
  empty: 'Nenhuma categoria com esses filtros.',
  openVote: 'Ver concorrentes e votar →',
  open: 'Ver concorrentes →',
  indexNote: '**Índice de Estratégia de Mídia (IEM):** nota de 0 a 100 com os indicadores do relatório de resultados, todos proporcionais ao tamanho da campanha: CPM qualificado (35%), TRP (30%), alcance do público-alvo (25%) e GRP (10%). A entrega e a pontualidade das inserções não entram: dependem da plataforma e do veículo, não da estratégia do anunciante. Cada critério compara só concorrentes do mesmo meio e do mesmo nível. Detalhes no item 4.1 do regulamento.',
}

export const CATEGORY = {
  back: '← Todas as categorias',
  previous: 'Categoria anterior',
  next: 'Próxima categoria',
  jump: 'Ir para a categoria',
  rule: 'Regra da premiação',
  ruleLink: 'Regra da premiação ↓',
  chooseLevel: 'Escolher o nível',
  voteLevelNote: (level) => (level === 'Goiás'
    ? 'Mostrando todos os concorrentes do estado. Cada cidade tem a sua votação: escolha a cidade acima para ver quem concorre nela.'
    : `Mostrando quem concorre em ${level}. O voto dado em ${level} vale só para ${level}.`),
  voteGate: { title: 'Entre para votar', text: 'Aqui você vê todos os concorrentes. Para votar, entre com a sua conta da Ummix Ads; quem ainda não tem conta cria na hora, sem custo.' },
  voteWindow: 'A votação vai de **1º de janeiro a 28 de fevereiro de 2027**.',
  caseGate: { title: 'Inscreva o seu case', text: 'A inscrição sai em nome da conta do anunciante na Ummix Ads.' },
  caseWindow: 'As inscrições de case vão de **1º a 31 de janeiro de 2027**. A votação dos cases vai de **1º a 28 de fevereiro**.',
  caseWaiting: 'Aguardando a inscrição de cases. Ainda não há cases disponíveis para votação.',
  caseGuide: {
    title: 'Antes de começar',
    items: [
      'Só o anunciante inscreve, com a conta da empresa na Ummix Ads.',
      'Cada case precisa estar ligado a um contrato veiculado pela plataforma em 2026.',
      'Tenha à mão o número do contrato e os comprovantes do resultado, como relatórios, prints, fotos ou vídeos.',
      'A Ummix Ads anexa ao case os dados da campanha desse contrato.',
      'Os cases aprovados entram na votação, de 1º a 28 de fevereiro. O 1º, o 2º e o 3º lugar são anunciados em 3 de março.',
    ],
  },
  contestantTotal: (count) => (count === 1 ? '1 concorrente de 2026.' : `Os ${count} concorrentes de 2026, em ordem alfabética.`),
  loadingContestants: 'Carregando concorrentes…',
  noContestants: 'Concorrentes em breve',
  contestants: 'Concorrentes',
  contestantsIn: (level) => (level === 'Goiás' ? 'Concorrentes no nível estadual' : `Concorrentes em ${level}`),
  seconds: 'segundos',
  audio: 'Ouvir o spot',
  video: 'Assistir ao VT',
  noMediaSupport: 'Seu navegador não reproduz este arquivo.',
  photoAlt: 'Foto de',
}

// Podium of the data categories (D-31).
export const RESULTS = {
  title: (level) => ({ Goiás: 'Resultado no nível estadual', Nacional: 'Resultado no nível nacional' })[level] ?? `Resultado em ${level}`,
  loading: 'Carregando o resultado…',
  missingTitle: 'Resultado em 1º de janeiro',
  missingText: 'O 1º, o 2º e o 3º lugar de cada cidade e do estado entram nesta página em 1º de janeiro de 2027.',
  pending: 'Em apuração.',
  error: 'Não foi possível carregar o resultado agora. Tente novamente em instantes.',
  trophy: 'Troféu Ummix Awards',
  medals: ['ouro', 'prata', 'bronze'],
  place: (position) => `${position}º`,
  agency: 'Agência',
  partner: 'Partner',
}

// Regulation of Edy's site, with items 2.2 and 4.6 as asked on 23/12 (#5825). Final text pending (Q-01).
export const REGULATION = {
  title: 'Regulamento',
  version: 'Versão de 23 de dezembro de 2026',
  sections: [
    {
      id: 'reg-1',
      title: '1. O prêmio',
      blocks: [
        { text: 'O Ummix Awards 2027 reconhece os anunciantes, as campanhas, os veículos, os profissionais e os artistas que se destacaram no rádio e na TV em 2026, a partir dos dados da plataforma Ummix Ads. Os vencedores, municipais e estaduais, são premiados numa noite de premiação, em 10 de março de 2027, data em que a Ummix Ads completa 2 anos.' },
        { text: '1.1. Organização: Ummix Ads, por meio da Comissão Organizadora formada pela sua equipe.' },
        { text: '1.2. Ano-base: campanhas veiculadas por meio da plataforma Ummix Ads de 1º de janeiro a 31 de dezembro de 2026.' },
        { text: '1.3. Participação: automática. Todos que anunciaram pela plataforma no ano-base concorrem, sem taxa, sem inscrição e sem indicação; nas categorias de música, todos os artistas e músicas tocados nas rádios monitoradas (item 4.7). A única inscrição é a do case da Campanha do Ano (item 2.3).' },
        { text: '1.4. Calendário:' },
        { table: { caption: 'Calendário do prêmio', headers: ['Etapa', 'Data'], rows: CALENDAR.steps.map(({ date, text }) => [text, `${date} de 2027`]) } },
        { text: 'A página do prêmio entra no ar em 1º de janeiro, já com a votação e as inscrições de case abertas; o lançamento oficial é em 4 de janeiro. A votação é feita na plataforma Ummix Ads. A Comissão Organizadora pode ajustar as datas, avisando os participantes pela página do prêmio.' },
      ],
    },
    {
      id: 'reg-2',
      title: '2. Quem participa',
      blocks: [
        { text: 'Participam automaticamente todos os que compraram, planejaram ou veicularam mídia pela Ummix Ads no ano-base, os profissionais que estão nesses contratos e, nas categorias de música, os artistas e músicas tocados nas rádios monitoradas. Não há indicação.' },
        {
          table: {
            caption: 'Públicos do prêmio',
            headers: ['Público', 'Quem é'],
            rows: [
              ['Agência', 'Agência de publicidade que planejou ou comprou campanhas pela plataforma'],
              ['Anunciante', 'Empresa que teve campanha veiculada pela plataforma, direto ou por agência'],
              ['Instituição', 'Entidade de classe, associação ou Sistema S que veiculou campanha pela plataforma'],
              ['Música', 'Artistas e músicas tocados nas rádios das praças da plataforma'],
              ['Partner', 'Parceiro que trouxe anunciantes para a Ummix Ads'],
              ['Profissionais', 'Quem está nos contratos de 2026: quem assinou pelo anunciante, quem planejou ou comprou a mídia e quem atendeu no veículo'],
              ['Ummix Ads', 'Executivos de contas e sócios licenciados que atenderam os contratos da plataforma'],
              ['Veículo de rádio', 'Emissora de rádio que veiculou campanhas compradas pela plataforma'],
              ['Veículo de TV', 'Emissora de TV que veiculou campanhas compradas pela plataforma'],
            ],
          },
        },
        { text: '2.1. Participação automática: quem estiver no ano-base já concorre em todas as categorias do seu público, sem precisar se inscrever.' },
        { text: '2.2. Sem exclusão: todos que anunciaram pela plataforma no ano-base concorrem. Não há opção de recusar a participação. O profissional que não quiser aparecer na página pode pedir a retirada do seu nome à Comissão Organizadora.' },
        { text: '2.3. Campanha do Ano: é a única categoria com inscrição. O anunciante inscreve, pela plataforma Ummix Ads, um case ligado a um contrato veiculado pela plataforma no ano-base, contando como a campanha contribuiu para o resultado do negócio. As inscrições vão de 1º a 31 de janeiro de 2027, e os cases aprovados são votados de 1º a 28 de fevereiro.' },
        { text: '2.4. Case: a Ummix Ads anexa ao case os dados da campanha do contrato vinculado. O inscrito conta o case (objetivo, o que foi feito e o que mudou no negócio), informa o número próprio que comprova o resultado (vendas, leads, ligações, movimento) e escreve uma frase de depoimento.' },
        { text: '2.5. Peças e profissionais: concorrem automaticamente todas as peças (spots e VTs) veiculadas pela plataforma no ano-base e os profissionais que estão nos contratos: quem assinou pelo anunciante, quem planejou ou comprou a mídia na agência ou na empresa e quem atendeu a campanha no veículo.' },
        { text: '2.6. Conflito de interesse: empresas em que sócios ou licenciados da Ummix Ads tenham participação, e os próprios sócios e licenciados, concorrem apenas nas categorias apuradas por dados. Vale a situação em 1º de janeiro de 2027, quando a votação abre: quem já deixou a sociedade ou a licença concorre normalmente. A exceção é a categoria Melhor Atendimento Ummix Ads, feita para a equipe e os licenciados. Integrantes da Comissão Organizadora não votam.' },
      ],
    },
    {
      id: 'reg-3',
      title: '3. Níveis de premiação',
      blocks: [
        { text: 'A edição 2027 tem vencedores municipais e estaduais e, nas categorias de música, também nacionais.' },
        { text: '3.1. Municipal: cada praça da Ummix Ads tem seus vencedores. As praças do ano-base são Anápolis, Aparecida de Goiânia, Goiânia, Jataí, Quirinópolis e Rio Verde. Nas categorias de música, entra também São Paulo capital.' },
        { text: '3.2. Estadual: reúne todas as praças de cada estado e escolhe o destaque do estado em cada categoria. Nesta edição, o nível estadual é Goiás e, nas categorias de música, também São Paulo.' },
        { text: '3.2.1. Nacional: reúne todas as praças e estados em que a Ummix Ads atua e escolhe o destaque nacional. Nesta edição, há troféu nacional só nas categorias de música, que juntam Goiás e São Paulo. Nas demais categorias, todas as praças da disputa são de Goiás, e o prêmio vai até o nível estadual; o nacional entra quando houver praças de mais de um estado, e cresce a cada ano, junto com a plataforma.' },
        { text: '3.3. Sem mínimo de concorrentes: toda praça tem seus vencedores, mesmo com poucos concorrentes.' },
        { text: '3.4. Categorias por votação: também têm vencedor em cada cidade e no estado, inclusive a Campanha do Ano. A votação é separada por nível: há uma votação em cada cidade, uma no estado e, quando houver, uma nacional. Qualquer usuário pode votar em todas, mas o voto dado numa cidade vale só para aquela cidade, e o voto estadual vale só para o estado. Quem concorre em várias cidades precisa ser votado em cada uma. Assim, cada praça tem os seus campeões, decididos por quem votou naquela praça.' },
      ],
    },
    {
      id: 'reg-4',
      title: '4. Categorias e critérios',
      blocks: [
        { text: 'São 26 categorias. Dezesseis são apuradas pelos dados da plataforma; oito são decididas pelo júri misto, formado pelos usuários da Ummix Ads e pelo júri convidado (item 5); e duas, Melhor Atendimento Ummix Ads e Partner com Melhor Estratégia de Mídia, somam dados da plataforma (50%) e a nota dos clientes que fizeram campanha pela plataforma em 2026 (50%).' },
        { text: '4.1. Índice de Estratégia de Mídia (IEM): nota de 0 a 100 que usa os indicadores do relatório de resultados da Ummix Ads. Todos são proporcionais ao tamanho da campanha: uma campanha pequena e bem planejada pode superar uma grande.' },
        {
          list: [
            '35%: CPM qualificado, o custo por mil impressões no público-alvo (quanto menor, maior a nota)',
            '30%: TRP, o alcance no público-alvo multiplicado pela frequência',
            '25%: alcance do público-alvo, o percentual das pessoas com o perfil que a campanha atingiu',
            '10%: GRP, o alcance no mercado multiplicado pela frequência',
          ],
        },
        { text: 'A entrega acima do comprado e as inserções dentro da faixa contratada não entram no IEM, porque dependem da plataforma e do veículo, não da estratégia do anunciante. A pontualidade é avaliada nas categorias Rádio e TV com Melhor Entrega. Alcance acima de 100% no relatório conta como 100%.' },
        { text: 'Cada critério é comparado apenas entre concorrentes do mesmo meio (rádio ou TV) e do mesmo nível (praça ou estado). Valores em reais nunca são divulgados.' },
        { text: '4.2. Proteção dos indicadores: só vale o resultado realizado e auditado, nunca o planejado. A frequência conta até o teto recomendado pela plataforma. O público-alvo é o definido no planejamento, antes da veiculação, e precisa ter pelo menos 5% das pessoas da praça. A Comissão Organizadora desclassifica campanhas com sinais de terem sido montadas só para melhorar os indicadores do prêmio.' },
        { text: '4.3. Categorias:' },
        {
          table: {
            caption: 'As 26 categorias',
            headers: ['Público', 'Categoria', 'Critério', 'Decisão'],
            rows: ALL_CATEGORIES.map(({ audience, name, criterion, decision }) => [audience, name, criterion, DECISIONS[decision].regulationLabel]),
          },
        },
        { text: '4.4. Volume mínimo: veículos concorrem a partir de 2 campanhas no ano-base. Nesta edição, agências e partners concorrem a partir de 1 campanha.' },
        { text: '4.5. Nota mínima: nesta edição, não há nota mínima: cada categoria por dados premia os três primeiros colocados de cada cidade e do estado, mesmo com poucos concorrentes.' },
        { text: '4.6. Resultado das categorias por dados: o ranking pelas métricas é divulgado na página do prêmio em 1º de janeiro de 2027, com 1º, 2º e 3º lugar em cada cidade e no estado. Os números das campanhas não são divulgados, só as posições. O 1º lugar recebe o troféu (item 6). Cada anunciante concorre nas cidades da segmentação (geolocalização) definida no contrato, desde que a campanha tenha tido pelo menos uma rádio ou TV no ar que alcance aquela cidade. As emissoras de Goiânia alcançam também Aparecida de Goiânia.' },
        { text: '4.7. Música: quatro das cinco categorias de música são apuradas pelo público único (a Música com Maior Público por Execução usa a média de pessoas alcançadas a cada execução), isto é, o número de pessoas diferentes que ouviram a música, medido pela plataforma a partir das execuções nas rádios monitoradas de cada praça em 2026. Concorrem automaticamente todos os artistas e músicas, sem inscrição e sem necessidade de ser cliente. Na Música Revelação, vale a data de lançamento da música nas plataformas digitais. No Artista Revelação, concorre quem não teve nenhuma música tocada nas rádios monitoradas antes de 2026 e lançou a primeira música a partir de 1º de janeiro de 2025, pela data de lançamento nas plataformas digitais. Os vencedores recebem troféu e selo digital.' },
        { text: '4.8. Empate: vence quem tiver mais campanhas no ano-base. Se ainda houver empate, a Comissão Organizadora decide.' },
      ],
    },
    {
      id: 'reg-5',
      title: '5. Júri misto e votação',
      blocks: [
        { text: 'Oito categorias são decididas por um júri misto, formado pelos usuários da Ummix Ads e por um júri convidado, com votação online na plataforma Ummix Ads de 1º de janeiro a 28 de fevereiro de 2027 (na Campanha do Ano, de 1º a 28 de fevereiro). Há vencedor em cada cidade e no estado; na Campanha do Ano, com 1º, 2º e 3º lugar em cada nível.' },
        { text: '5.1. Concorrentes: nas categorias de peças, todas as peças veiculadas pela plataforma no ano-base; na de instituição, as peças de entidades de classe, associações e Sistema S. Nas de profissionais, todos os que estão nos contratos (item 2.5). Todos aparecem na página do prêmio, em ordem alfabética. Na Campanha do Ano, concorrem os cases inscritos (item 2.3) que cumprirem os requisitos mínimos conferidos pela Comissão Organizadora: contrato vinculado, número que comprove o resultado, comprovantes anexados e autorização de exibição.' },
        { text: '5.2. Votação: de 1º de janeiro a 28 de fevereiro de 2027, os dois grupos do item 5.3 escolhem, em cada categoria, o melhor entre os concorrentes. Na Campanha do Ano, a votação vai de 1º a 28 de fevereiro, com os cases inscritos em janeiro que cumprirem os requisitos mínimos. Os vencedores são anunciados em 3 de março de 2027 e premiados no evento de 10 de março; na Campanha do Ano, são anunciados o 1º, o 2º e o 3º lugar.' },
        { text: '5.3. Composição e peso dos votos:' },
        {
          table: {
            caption: 'Peso de cada grupo votante',
            headers: ['Grupo votante', 'Peso'],
            rows: [
              ['Usuários da Ummix Ads: qualquer pessoa com conta na plataforma, criada em qualquer data, mesmo sem ter veiculado. Quem quiser votar cria a conta na hora, sem custo', '50%'],
              ['Júri convidado: publicitários e profissionais convidados pela Comissão Organizadora', '50%'],
            ],
          },
        },
        { text: '5.4. Como se vota: a pessoa entra na categoria, ouve ou assiste às peças, lê os cases e vota em um concorrente, o que considera o melhor, ali mesmo. Não há nota: cada voto vale um voto.' },
        { text: '5.5. Resultado: em cada grupo, contam-se os votos de cada concorrente. O resultado é a parte dos votos que o concorrente recebeu em cada grupo, multiplicada pelo peso do grupo. Exemplo: quem recebe 40% dos votos dos usuários e 20% dos votos do júri fica com 30% (metade de 40% + metade de 20%). Assim, ninguém ganha só pelo voto dos usuários ou só pelo do júri. Vence o maior resultado; na Campanha do Ano, os três maiores ficam em 1º, 2º e 3º lugar. Empate: vence quem teve mais votos do júri convidado; se o empate continuar, a Comissão Organizadora decide.' },
        { text: '5.6. Impedimentos: ninguém vota em campanha, peça ou profissional da própria empresa. Esses votos são descartados automaticamente.' },
        { text: '5.7. Um voto por pessoa: todos votam em todas as categorias por votação, de qualquer cidade. Para votar ou inscrever um case, a pessoa entra na plataforma com a sua conta da Ummix Ads; quem ainda não tem conta cria na hora, sem custo. Cada conta vota uma vez em cada categoria e em cada nível (cidade e estado), como no item 3.4.' },
      ],
    },
    {
      id: 'reg-6',
      title: '6. Premiação, uso de dados e disposições gerais',
      blocks: [
        { text: 'Os vencedores recebem troféu, selo digital e 1% a mais sobre as campanhas de 2027 (item 6.2). Os vencedores municipais e estaduais são convidados para receber o troféu na noite de premiação de 10 de março de 2027. Local e convidados do evento são definidos e comunicados pela Comissão Organizadora.' },
        { text: '6.1. Vencedores: troféu Ummix Awards 2027 e selo digital "Vencedor Ummix Awards 2027", com a categoria e o nível (cidade ou estado), para uso livre na comunicação do vencedor.' },
        { text: '6.2. 1% a mais em 2027: em todas as campanhas contratadas pela plataforma Ummix Ads durante o ano de 2027, cada vencedor, municipal ou estadual, recebe 1 ponto percentual a mais sobre o valor da campanha, nas mesmas regras do cashback da Ummix Ads (pagamento até o vencimento e resgate em até 90 dias). Anunciantes, agências e instituições vencedores e os vencedores das categorias de profissionais de mídia e de marketing e de gestores e empresários passam de 1% para 2% de cashback. Partners vencedores da categoria Partner com Melhor Estratégia de Mídia, que recebem em dinheiro, passam de 24,5% para 25,5%. Quando um anunciante trazido por um partner vence, o ponto a mais vai para o anunciante, e o partner aparece com ele na página e na premiação. Veículos de rádio e TV vencedores recebem 1 ponto percentual a mais no repasse das campanhas veiculadas por eles. O vencedor de Profissional de Veículo do Ano passa a receber 1% de cashback sobre as campanhas da plataforma no seu veículo, com ciência da emissora. O vencedor de Melhor Atendimento Ummix Ads recebe 1 ponto percentual a mais na sua comissão ou no seu repasse sobre as campanhas que atender em 2027. Vencer em mais de uma categoria ou nível não acumula: o bônus é de 1 ponto por vencedor. A soma dos bônus num mesmo contrato tem teto de 5% do valor da campanha. Se passar disso, os 5% são divididos proporcionalmente entre quem tem direito: se 7 vencedores têm 1% cada (7%), cada um recebe 5 ÷ 7, cerca de 0,71%. Exemplo: a cada R$ 50 mil em campanhas, o cashback de um anunciante vencedor passa de R$ 500 para R$ 1.000. O potencial de R$ 60 mil em bônus é uma estimativa da Comissão Organizadora, feita com base no volume de campanhas previsto para 2027, e serve para dimensionar o prêmio. Não há limite para o total distribuído: cada vencedor recebe o seu bônus nas condições deste item.' },
        { text: '6.3. 2º e 3º lugares: nas categorias por dados, o 2º e o 3º lugar de cada cidade e do estado recebem certificado digital e selo "Ummix Awards 2027", com a posição e a categoria.' },
        { text: '6.4. Homenagem Ummix Ads: além dos vencedores, a Ummix Ads homenageia pessoas que, no entendimento da Comissão Organizadora, foram relevantes para a comunicação, o rádio, a TV ou a publicidade. A homenagem não é uma categoria: não há disputa, votação nem inscrição, nem 2º e 3º lugar. Nesta edição, há homenageados estaduais e nacionais, nos níveis do item 3; para escolher o homenageado estadual, a Comissão Organizadora pode ouvir entidades da comunicação do estado. Os nomes são anunciados assim que confirmados, e os homenageados recebem a homenagem na noite de premiação de 10 de março de 2027. A homenagem não dá direito ao 1% a mais do item 6.2.' },
        { text: '6.5. Sigilo dos dados: os dados das campanhas são usados apenas para a apuração. A página do prêmio e a divulgação mostram só as posições (1º, 2º e 3º lugar), nunca os números das campanhas nem os valores investidos. Nas categorias por votação, as peças, os cases e os nomes dos profissionais concorrentes aparecem na página do prêmio e na plataforma durante a votação.' },
        { text: '6.6. Autorização de uso: quem anunciou pela plataforma no ano-base autoriza a Ummix Ads a exibir as suas peças, o seu nome e a sua marca na página e na divulgação do prêmio. Ao inscrever um case, o anunciante autoriza também a exibição do case.' },
        { text: '6.7. Dados pessoais: o tratamento de dados segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).' },
        { text: '6.8. Contato e casos omissos: dúvidas e pedidos são feitos pelo formulário "Fale com a organização", nesta página. Casos não previstos neste regulamento e dúvidas sobre como aplicá-lo são decididos pela Comissão Organizadora, sem recurso. Essas decisões resolvem o caso em questão, seguindo o espírito deste regulamento, e não mudam as regras já publicadas. Quando uma decisão valer para todos os concorrentes, ela é divulgada na página do prêmio.' },
      ],
    },
  ],
}

export const CONTACT = {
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

export const CONTACT_ASIDE = {
  title: 'Regulamento',
  text: 'Casos não previstos no regulamento são decididos pela Comissão Organizadora.',
}

export const FOOTER = {
  organizer: 'Ummix Awards 2027. Organização: Ummix Ads Goiás Ltda., CNPJ 66.857.777/0001-85, por meio da Comissão Organizadora.',
  award: 'O prêmio',
  takePart: 'Participe',
  site: 'Site da Ummix Ads',
}
