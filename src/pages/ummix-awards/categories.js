// Categories of the Ummix Awards 2027 (spec 035, RF-01): texts of the award site approved by Edy (22/12/2026).
// Results by data never live here: they come from a file uploaded on January 1st (results.js, D-31).
// `**text**` is shown in bold (RichText.jsx).

// Media Strategy Index (IEM), used by the "Melhor Estratégia de Mídia" categories.
const IEM_DEFINITION = '**IEM (Índice de Estratégia de Mídia)** é uma nota de 0 a 100 que mostra se o anunciante fez boas escolhas de mídia: se falou com o público certo, pagando bem por isso e com força suficiente para ser lembrado. A nota sai de quatro números do relatório de resultados que a Ummix Ads entrega ao fim de cada campanha:'
const IEM_DETAILS = [
  {
    list: [
      '**Custo para falar com o público certo** (CPM no público-alvo, 35%): quanto custou cada mil impressões dentro do público-alvo. Quanto menor, melhor.',
      '**Força no público-alvo** (TRP, 30%): o alcance no público-alvo multiplicado pelo número médio de vezes que cada pessoa ouviu ou viu a campanha.',
      '**Alcance do público-alvo** (25%): de cada 100 pessoas do público-alvo, quantas ouviram ou viram a campanha.',
      '**Força na população toda** (GRP, 10%): a mesma conta do TRP, contando todas as pessoas da praça, e não só o público-alvo.',
    ],
  },
  { text: 'Em cada um desses números, as campanhas são comparadas entre si, no mesmo nível (cidade ou estado): a melhor recebe 100, a pior recebe 0 e as outras ficam no meio, pela posição. O IEM é a média dessas quatro notas, com os pesos acima. Se o relatório não tiver um dos números, o peso dele é dividido entre os outros; é preciso ter pelo menos 3. Alcance acima de 100% no relatório conta como 100%.' },
]

export const DECISIONS = {
  data: { label: 'Dados da plataforma', regulationLabel: 'Dados' },
  vote: { label: 'Votação: usuários e júri', regulationLabel: 'Júri misto' },
  mixed: { label: 'Dados e voto dos clientes', regulationLabel: 'Dados e voto dos clientes' },
}

// Audiences in alphabetical order, and categories in alphabetical order inside each one (Edy, 18/12/2026).
export const ALL_CATEGORIES = [
  {
    slug: 'agencia-com-melhor-estrategia-de-midia',
    audience: 'Agência',
    name: 'Agência com Melhor Estratégia de Mídia',
    criterion: 'Maior IEM médio das campanhas',
    decision: 'data',
    rule: [{ text: `Média do IEM das campanhas dos clientes que a agência atendeu. O ${IEM_DEFINITION}` }, ...IEM_DETAILS],
  },
  {
    slug: 'anunciante-com-melhor-estrategia-de-midia',
    audience: 'Anunciante',
    name: 'Anunciante com Melhor Estratégia de Mídia',
    criterion: 'Maior Índice de Estratégia de Mídia (IEM)',
    decision: 'data',
    rule: [{ text: IEM_DEFINITION }, ...IEM_DETAILS],
  },
  {
    slug: 'anunciante-presenca',
    audience: 'Anunciante',
    name: 'Anunciante Presença',
    criterion: 'Maior período de exposição ao público: mais dias com a marca no ar em 2026',
    decision: 'data',
    rule: [
      { text: 'Soma dos dias em que a marca esteve no ar em 2026, pelos períodos de veiculação das campanhas. Dia com duas campanhas ao mesmo tempo conta uma vez só.' },
    ],
  },
  {
    slug: 'anunciante-revelacao',
    audience: 'Anunciante',
    name: 'Anunciante Revelação',
    criterion: 'Maior IEM entre quem anunciou em rádio ou TV pela primeira vez em 2026',
    decision: 'data',
    rule: [{ text: `Mesmo critério da categoria Anunciante com Melhor Estratégia de Mídia: o ${IEM_DEFINITION}` }, ...IEM_DETAILS],
  },
  {
    slug: 'campanha-do-ano',
    audience: 'Anunciante',
    name: 'Campanha do Ano',
    criterion: 'Melhor resultado de negócio comprovado no case inscrito, ligado a um contrato da plataforma. Premia 1º, 2º e 3º lugar',
    decision: 'vote',
    submitsCase: true,
    rule: [
      { text: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam no case que consideram o melhor, entre os aprovados, de 1º a 28 de fevereiro de 2027.' },
    ],
  },
  {
    slug: 'melhor-spot-de-radio',
    audience: 'Anunciante e agência',
    name: 'Melhor Spot de Rádio',
    criterion: 'Criatividade da peça',
    decision: 'vote',
    rule: [
      { text: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam no concorrente que consideram o melhor (um voto por pessoa, cada voto vale um), de 1º de janeiro a 28 de fevereiro de 2027. O critério é a criatividade da peça.' },
    ],
  },
  {
    slug: 'melhor-vt',
    audience: 'Anunciante e agência',
    name: 'Melhor VT',
    criterion: 'Criatividade da peça',
    decision: 'vote',
    rule: [
      { text: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam no concorrente que consideram o melhor (um voto por pessoa, cada voto vale um), de 1º de janeiro a 28 de fevereiro de 2027. O critério é a criatividade da peça.' },
    ],
  },
  {
    slug: 'instituicao-com-melhor-estrategia-de-midia',
    audience: 'Instituição',
    name: 'Instituição com Melhor Estratégia de Mídia',
    criterion: 'Maior IEM entre entidades de classe, associações e Sistema S',
    decision: 'data',
    rule: [{ text: `Mesmo critério da categoria Anunciante com Melhor Estratégia de Mídia: o ${IEM_DEFINITION}` }, ...IEM_DETAILS],
  },
  {
    slug: 'melhor-spot-de-radio-de-instituicao',
    audience: 'Instituição',
    name: 'Melhor Spot de Rádio de Instituição',
    criterion: 'Criatividade da peça de entidades de classe, associações e Sistema S',
    decision: 'vote',
    rule: [
      { text: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam no concorrente que consideram o melhor (um voto por pessoa, cada voto vale um), de 1º de janeiro a 28 de fevereiro de 2027. O critério é a criatividade da peça.' },
    ],
  },
  {
    slug: 'artista-do-ano-no-radio',
    audience: 'Música',
    name: 'Artista do Ano no Rádio',
    criterion: 'Maior público único somando todas as músicas do artista tocadas em 2026',
    decision: 'data',
    national: true,
    rule: [
      { text: 'Público único somando todas as músicas do artista tocadas em 2026.' },
    ],
  },
  {
    slug: 'artista-revelacao-no-radio',
    audience: 'Música',
    name: 'Artista Revelação no Rádio',
    criterion: 'Maior público único entre os artistas que estrearam nas rádios em 2026',
    decision: 'data',
    national: true,
    rule: [
      { text: 'Público único somando as músicas do artista tocadas em 2026.' },
    ],
  },
  {
    slug: 'musica-com-maior-publico-por-execucao',
    audience: 'Música',
    name: 'Música com Maior Público por Execução',
    criterion: 'Mais pessoas alcançadas, em média, cada vez que a música tocou',
    decision: 'data',
    national: true,
    rule: [
      { text: 'Média de pessoas alcançadas cada vez que a música tocou.' },
    ],
  },
  {
    slug: 'musica-do-ano-no-radio',
    audience: 'Música',
    name: 'Música do Ano no Rádio',
    criterion: 'Maior público único: mais pessoas diferentes que ouviram a música nas rádios em 2026',
    decision: 'data',
    national: true,
    rule: [
      { text: 'Público único: número de pessoas diferentes que ouviram a música, medido pela plataforma a partir das execuções.' },
    ],
  },
  {
    slug: 'musica-revelacao-no-radio',
    audience: 'Música',
    name: 'Música Revelação no Rádio',
    criterion: 'Maior público único entre as músicas lançadas em 2026',
    decision: 'data',
    national: true,
    rule: [
      { text: 'Público único da música em 2026.' },
    ],
  },
  {
    slug: 'partner-com-melhor-estrategia-de-midia',
    audience: 'Partner',
    name: 'Partner com Melhor Estratégia de Mídia',
    criterion: 'IEM médio das campanhas dos anunciantes que trouxe (50%) e voto desses anunciantes (50%)',
    decision: 'mixed',
    rule: [{ text: `Nota final = 50% IEM + 50% nota dos clientes. **Voto (50%)**: de 1º de janeiro a 28 de fevereiro de 2027, cada anunciante trazido pelo partner que fez campanha pela plataforma em 2026 recebe um link e dá uma nota de 1 a 10 ao partner. Só vota em cada partner quem foi trazido por ele, e o partner não vota em si mesmo. A média é ponderada pelo número de contratos: o voto de um cliente conta uma vez para cada contrato de 2026 que ele teve com o partner. Contrato cujo cliente não votar conta como nota zero: cabe a cada concorrente mobilizar os próprios clientes para votar. **IEM (50%)**: média do IEM das campanhas dos anunciantes que o partner trouxe. O ${IEM_DEFINITION}` }, ...IEM_DETAILS],
    note: 'Os partners concorrem sem colocação até o fim da votação, em 28 de fevereiro. A nota final soma o IEM médio das campanhas que cada um trouxe (50%) e a nota dos anunciantes que ele trouxe (50%). Aqui estão todos os concorrentes, em ordem alfabética.',
    contestants: [
      { name: 'BC Assessoria', detail: 'Anunciante trazido: Primeira Mão Seminovos', cities: ['aparecida-de-goiania', 'goiania'] },
      { name: 'Nurion', detail: 'Anunciante trazido: Nurion', cities: ['aparecida-de-goiania', 'goiania'] },
      { name: 'OP!S Publicidade', detail: 'Anunciante trazido: Lago Mall', cities: ['aparecida-de-goiania', 'goiania'] },
    ],
  },
  {
    slug: 'gestor-ou-empresario-com-visao-de-marketing',
    audience: 'Profissionais',
    name: 'Gestor ou Empresário com Visão de Marketing',
    criterion: 'Quem assinou o contrato em nome da empresa e decide o marketing do negócio',
    decision: 'vote',
    rule: [
      { text: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam no concorrente que consideram o melhor (um voto por pessoa, cada voto vale um), de 1º de janeiro a 28 de fevereiro de 2027.' },
    ],
  },
  {
    slug: 'profissional-de-marketing-do-ano',
    audience: 'Profissionais',
    name: 'Profissional de Marketing do Ano',
    criterion: 'Gerente, diretor ou responsável pelo marketing que assinou o contrato pelo anunciante',
    decision: 'vote',
    rule: [
      { text: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam no concorrente que consideram o melhor (um voto por pessoa, cada voto vale um), de 1º de janeiro a 28 de fevereiro de 2027.' },
    ],
  },
  {
    slug: 'profissional-de-midia-do-ano',
    audience: 'Profissionais',
    name: 'Profissional de Mídia do Ano',
    criterion: 'Quem planejou ou comprou a mídia, em agência ou empresa',
    decision: 'vote',
    rule: [
      { text: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam no concorrente que consideram o melhor (um voto por pessoa, cada voto vale um), de 1º de janeiro a 28 de fevereiro de 2027.' },
    ],
  },
  {
    slug: 'profissional-de-veiculo-do-ano',
    audience: 'Profissionais',
    name: 'Profissional de Veículo do Ano',
    criterion: 'Quem atendeu as campanhas no veículo',
    decision: 'vote',
    rule: [
      { text: 'Usuários da Ummix Ads (peso de 50%) e júri convidado (peso de 50%) votam no concorrente que consideram o melhor (um voto por pessoa, cada voto vale um), de 1º de janeiro a 28 de fevereiro de 2027.' },
    ],
  },
  {
    slug: 'melhor-atendimento-ummix-ads',
    audience: 'Ummix Ads',
    name: 'Melhor Atendimento Ummix Ads',
    criterion: 'Quem atendeu os contratos de 2026 pela Ummix Ads: carteira e renovação (50%) e voto dos próprios clientes, contando a nota já dada no formulário de cashback (50%)',
    decision: 'mixed',
    rule: [
      { text: 'Nota final = 50% dados da plataforma + 50% voto dos clientes. **Dados (50%)**: metade pela carteira atendida em 2026 (número de clientes e valor investido por eles) e metade pela renovação (parte dos clientes atendidos que contrataram de novo). **Voto dos clientes (50%)**: de 1º de janeiro a 28 de fevereiro de 2027, cada cliente que fez campanha pela plataforma em 2026 recebe um link e dá uma nota de 1 a 10 a quem atendeu a campanha dele. Só vota em cada concorrente quem teve campanha atendida por ele. A nota que o cliente já deu ao atendimento no formulário de solicitação de cashback conta como o voto dele; se votar de novo pelo link, vale o voto novo. A média é ponderada pelo número de contratos: o voto de um cliente conta uma vez para cada contrato de 2026 que ele teve com o concorrente. Contrato cujo cliente não votar conta como nota zero: cabe a cada concorrente mobilizar os próprios clientes para votar.' },
    ],
    note: 'A nota final soma dados da plataforma (carteira e renovação, 50%) e o voto dos clientes que cada um atendeu em 2026 (50%), contando a avaliação já feita no formulário de cashback. A votação vai de 1º de janeiro a 28 de fevereiro. Aqui estão todos os concorrentes, em ordem alfabética.',
    contestants: [
      { name: 'Caroline Silveira', cities: ['anapolis', 'aparecida-de-goiania', 'goiania', 'jatai', 'quirinopolis', 'rio-verde'] },
      { name: 'Nina Soraya', cities: ['anapolis', 'aparecida-de-goiania', 'goiania', 'rio-verde'] },
      { name: 'Paulo Henrique Fernandes Ribeiro da Costa', cities: ['aparecida-de-goiania', 'goiania'] },
      { name: 'Raphael Moraes Valongo', cities: ['jatai', 'quirinopolis', 'rio-verde'] },
    ],
  },
  {
    slug: 'radio-com-melhor-atendimento',
    audience: 'Veículo de rádio',
    name: 'Rádio com Melhor Atendimento',
    criterion: 'Rapidez de resposta e taxa de pedidos respondidos em até 7 dias',
    decision: 'data',
    rule: [
      { text: 'Metade pela rapidez: a mediana do tempo de resposta, em horas úteis, aos pedidos feitos por e-mail em 2026 (confirmação de PI, materiais, comprovantes), comparada com as das outras emissoras; a mais rápida recebe 100 e a mais lenta, 0. Metade pela taxa de resposta: o percentual de pedidos respondidos em até 7 dias. Entra toda emissora que cumpre o volume mínimo (item 4.4) e tem pelo menos 1 pedido registrado; pedido sem resposta conta como a resposta mais lenta. A partir de 2027, o atendimento passa a ser medido dentro da plataforma.' },
    ],
  },
  {
    slug: 'radio-com-melhor-entrega',
    audience: 'Veículo de rádio',
    name: 'Rádio com Melhor Entrega',
    criterion: 'Maior percentual de inserções irradiadas dentro da faixa contratada, pela auditoria de veiculação',
    decision: 'data',
    rule: [
      { text: 'Percentual das inserções contratadas que foram ao ar dentro da faixa de horário contratada, somando todas as campanhas do ano, pela auditoria de veiculação. Inserções extras não contam a mais.' },
    ],
  },
  {
    slug: 'radio-do-ano',
    audience: 'Veículo de rádio',
    name: 'Rádio do Ano',
    criterion: 'Média, com pesos iguais, de entrega, atendimento e aceite das propostas enviadas à emissora',
    decision: 'data',
    rule: [
      { text: 'Nota final = média, com pesos iguais, de três notas de 0 a 100:' },
      {
        list: [
          '**Entrega**: percentual das inserções contratadas que foram ao ar dentro da faixa de horário contratada, somando todas as campanhas do ano, pela auditoria de veiculação. Inserções extras não contam a mais.',
          '**Atendimento**: metade pela rapidez, que é a mediana do tempo de resposta, em horas úteis, aos pedidos feitos por e-mail em 2026 (confirmação do pedido de inserção, materiais, comprovantes), comparada com a das outras emissoras: a mais rápida recebe 100 e a mais lenta, 0. A outra metade é a taxa de resposta: o percentual de pedidos respondidos em até 7 dias. Pedido sem resposta conta como a resposta mais lenta.',
          '**Aceite das propostas**: metade pela taxa de propostas aceitas e metade pela quantidade de propostas aceitas, contando só as propostas que a plataforma enviou à emissora em 2026.',
        ],
      },
      { text: 'Emissora que não recebeu proposta é avaliada pelas outras duas notas. As notas de entrega e de atendimento são as mesmas usadas nas categorias Rádio com Melhor Entrega e Rádio com Melhor Atendimento.' },
    ],
  },
  {
    slug: 'tv-com-melhor-atendimento',
    audience: 'Veículo de TV',
    name: 'TV com Melhor Atendimento',
    criterion: 'Rapidez de resposta e taxa de pedidos respondidos em até 7 dias',
    decision: 'data',
    rule: [
      { text: 'Metade pela rapidez: a mediana do tempo de resposta, em horas úteis, aos pedidos feitos por e-mail em 2026 (confirmação de PI, materiais, comprovantes), comparada com as das outras emissoras; a mais rápida recebe 100 e a mais lenta, 0. Metade pela taxa de resposta: o percentual de pedidos respondidos em até 7 dias. Entra toda emissora que cumpre o volume mínimo (item 4.4) e tem pelo menos 1 pedido registrado; pedido sem resposta conta como a resposta mais lenta. A partir de 2027, o atendimento passa a ser medido dentro da plataforma.' },
    ],
  },
  {
    slug: 'tv-com-melhor-entrega',
    audience: 'Veículo de TV',
    name: 'TV com Melhor Entrega',
    criterion: 'Maior percentual de inserções exibidas dentro da faixa contratada, pela auditoria de veiculação',
    decision: 'data',
    rule: [
      { text: 'Percentual das inserções contratadas com exibição comprovada dentro da faixa de horário contratada, pela auditoria de veiculação e pelos comprovantes de exibição. Inserção sem comprovação não conta como entregue.' },
    ],
  },
  {
    slug: 'tv-do-ano',
    audience: 'Veículo de TV',
    name: 'TV do Ano',
    criterion: 'Média, com pesos iguais, de entrega, atendimento e aceite das propostas enviadas à emissora',
    decision: 'data',
    rule: [
      { text: 'Nota final = média, com pesos iguais, de três notas de 0 a 100:' },
      {
        list: [
          '**Entrega**: percentual das inserções contratadas com exibição comprovada dentro da faixa de horário contratada, pela auditoria de veiculação e pelos comprovantes de exibição. Inserção sem comprovação não conta como entregue.',
          '**Atendimento**: metade pela rapidez, que é a mediana do tempo de resposta, em horas úteis, aos pedidos feitos por e-mail em 2026 (confirmação do pedido de inserção, materiais, comprovantes), comparada com a das outras emissoras: a mais rápida recebe 100 e a mais lenta, 0. A outra metade é a taxa de resposta: o percentual de pedidos respondidos em até 7 dias. Pedido sem resposta conta como a resposta mais lenta.',
          '**Aceite das propostas**: metade pela taxa de propostas aceitas e metade pela quantidade de propostas aceitas, contando só as propostas que a plataforma enviou à emissora em 2026.',
        ],
      },
      { text: 'Emissora que não recebeu proposta é avaliada pelas outras duas notas. As notas de entrega e de atendimento são as mesmas usadas nas categorias TV com Melhor Entrega e TV com Melhor Atendimento.' },
    ],
  },
]

// The music categories are off the page until their data is ready (Edy, 23/12/2026). The regulation keeps the 26.
// To bring them back: true here, and their results in the file read by results.js. Counts and texts follow.
export const SHOW_MUSIC = false

export const CATEGORIES = ALL_CATEGORIES.filter(({ national }) => SHOW_MUSIC || !national)

export const findCategory = (slug) => CATEGORIES.find((category) => category.slug === slug)

export const levelsText = ({ national }) => (national ? 'Municipal, estadual e nacional' : 'Municipal e estadual')

export const entryText = ({ submitsCase }) => (submitsCase ? 'Inscrição de case' : 'Automática')
