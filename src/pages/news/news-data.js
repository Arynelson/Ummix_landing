// Notícias da Ummix Ads em português, inglês e espanhol.
// Para publicar uma notícia nova: acrescente um item no topo da lista (a mais recente primeiro),
// com os textos em pt, en e es, e, se tiver foto, coloque-a em public/assets/noticias/ em 16:9 (1600 x 900).
// O endereço é /noticias/<slug>, /en/noticias/<slug> e /es/noticias/<slug> (o mesmo slug nos três idiomas).
// Nomes de prêmios e instituições ficam em português em todos os idiomas.

export const NEWS = [
  {
    slug: 'ummix-awards-2027',
    date: '2026-12-16',
    image: null,
    // Notícia sem foto: o título da arte da marca.
    artworkTitle: 'Ummix Awards 2027',
    pt: {
      kicker: 'Lançamento em 4 de janeiro',
      title: 'Ummix Ads lança o Ummix Awards 2027',
      summary:
        'O prêmio reconhece anunciantes, agências, veículos e profissionais de rádio e TV pelas campanhas de 2026.',
      imageAlt: '',
      body: [
        'Em 4 de janeiro de 2027, a Ummix Ads lança o Ummix Awards 2027, prêmio para anunciantes, agências, veículos e profissionais que fizeram campanhas de rádio e TV com a Ummix em 2026.',
        'Quem anunciou em 2026 concorre automaticamente, sem inscrição. Parte das categorias é decidida pelos dados das campanhas, como alcance e entrega, e parte por votação.',
        'A votação reúne três grupos: usuários da plataforma, com 50% do peso; publicitários convidados, com 30%; e voto popular, com 20%. Quem tiver conta na plataforma criada até 3 de janeiro de 2027 vota no grupo de usuários.',
        'Anunciantes e agências vencedores ganham cashback em dobro durante todo o ano de 2027, proporcional ao que investirem. Veículos vencedores recebem troféu e selo.',
        'O regulamento completo e as categorias serão publicados no lançamento.',
      ],
    },
    en: {
      kicker: 'Launching January 4',
      title: 'Ummix Ads launches the Ummix Awards 2027',
      summary:
        'The award recognizes advertisers, agencies, media outlets and radio and TV professionals for their 2026 campaigns.',
      imageAlt: '',
      body: [
        'On January 4, 2027, Ummix Ads launches the Ummix Awards 2027, an award for advertisers, agencies, media outlets and professionals who ran radio and TV campaigns with Ummix in 2026.',
        'Everyone who advertised in 2026 is entered automatically, with no sign-up required. Some categories are decided by campaign data, such as reach and delivery, and others by vote.',
        'Voting brings together three groups: platform users, with 50% of the weight; invited advertising professionals, with 30%; and a public vote, with 20%. Anyone whose platform account is created by January 3, 2027 votes in the users group.',
        'Winning advertisers and agencies earn double cashback throughout 2027, in proportion to what they invest. Winning media outlets receive a trophy and a badge.',
        'The full rules and the categories will be published at the launch.',
      ],
    },
    es: {
      kicker: 'Lanzamiento el 4 de enero',
      title: 'Ummix Ads lanza los Ummix Awards 2027',
      summary:
        'El premio reconoce a anunciantes, agencias, medios y profesionales de radio y TV por sus campañas de 2026.',
      imageAlt: '',
      body: [
        'El 4 de enero de 2027, Ummix Ads lanza los Ummix Awards 2027, un premio para anunciantes, agencias, medios y profesionales que hicieron campañas de radio y TV con Ummix en 2026.',
        'Quien anunció en 2026 participa automáticamente, sin inscripción. Parte de las categorías se decide por los datos de las campañas, como alcance y entrega, y parte por votación.',
        'La votación reúne a tres grupos: usuarios de la plataforma, con el 50 % del peso; publicistas invitados, con el 30 %; y voto popular, con el 20 %. Quien tenga una cuenta en la plataforma creada hasta el 3 de enero de 2027 vota en el grupo de usuarios.',
        'Los anunciantes y agencias ganadores reciben cashback doble durante todo 2027, proporcional a lo que inviertan. Los medios ganadores reciben trofeo y sello.',
        'El reglamento completo y las categorías se publicarán en el lanzamiento.',
      ],
    },
  },
  {
    slug: 'desafio-de-inovacao-nib',
    date: '2026-12-09',
    image: '/assets/noticias/desafio-de-inovacao-nib.jpg',
    pt: {
      kicker: 'ABDI',
      title: 'Ummix Ads fica em 1º lugar no Desafio de Inovação NIB com central de inteligência de dados',
      summary:
        'A proposta de uma central de inteligência territorial para a indústria recebeu nota máxima da banca e R$ 50 mil para a prova de conceito.',
      imageAlt: 'Representantes da Ummix Ads recebem o prêmio do Desafio de Inovação NIB, em Brasília',
      body: [
        'A Ummix Ads ficou em 1º lugar geral no Desafio de Inovação NIB, concurso da Agência Brasileira de Desenvolvimento Industrial (ABDI) que seleciona soluções inovadoras para a Nova Indústria Brasil. A proposta recebeu nota 20, a máxima, dos dois avaliadores da banca.',
        'A Ummix Ads também garantiu uma das vagas da Prova de Conceito, com R$ 50 mil para colocar a solução em teste com a indústria. A premiação foi entregue em Brasília, durante o Indústria 5.0, o Encontro da Nova Indústria Brasil. Nesta edição, 46 propostas chegaram à etapa de pitch, divididas em cinco temáticas. A Ummix Ads concorreu na de transformação digital da indústria.',
        'A proposta é a Central de Inteligência Territorial e Dados Industriais. Ela parte de um problema comum no setor: a indústria sabe o que vendeu, mas não sabe o que cada cidade quer comprar. A Ummix Ads mede em campo a intenção de compra da população, município por município; a indústria contribui com as suas vendas, agregadas por município; e um painel cruza as duas bases para mostrar onde há demanda e pouca venda.',
        '“Disputamos com propostas do país inteiro e tiramos a nota máxima da banca. A pesquisa que fazemos nas cidades virou uma ferramenta para a indústria decidir onde vender e onde investir. Agora é colocar a central em campo e provar o resultado com dados”, afirma Edy Medrado, fundador e CEO da Ummix Ads.',
      ],
    },
    en: {
      kicker: 'ABDI',
      title: 'Ummix Ads takes first place in the Desafio de Inovação NIB with a data intelligence hub',
      summary:
        'The proposal for a territorial intelligence hub for industry received the top score from the judges and R$ 50,000 for the proof of concept.',
      imageAlt: 'Ummix Ads representatives receive the Desafio de Inovação NIB award in Brasília',
      body: [
        'Ummix Ads took first place overall in the Desafio de Inovação NIB, a competition run by the Agência Brasileira de Desenvolvimento Industrial (ABDI), Brazil’s industrial development agency, that selects innovative solutions for the Nova Indústria Brasil program. The proposal received a score of 20, the maximum, from both judges on the panel.',
        'Ummix Ads also secured one of the Proof of Concept slots, with R$ 50,000 to test the solution with industry. The award was presented in Brasília during Indústria 5.0, the Nova Indústria Brasil meeting. In this edition, 46 proposals reached the pitch stage, divided into five themes. Ummix Ads competed in the digital transformation of industry theme.',
        'The proposal is the Central de Inteligência Territorial e Dados Industriais (Territorial Intelligence and Industrial Data Hub). It starts from a common problem in the sector: manufacturers know what they sold, but not what each city wants to buy. Ummix Ads measures the population’s purchase intent in the field, municipality by municipality; manufacturers contribute their sales, aggregated by municipality; and a dashboard cross-references both datasets to show where there is demand but few sales.',
        '“We competed against proposals from all over the country and got the top score from the judges. The research we do in cities has become a tool for industry to decide where to sell and where to invest. Now it’s about putting the hub in the field and proving the results with data,” says Edy Medrado, founder and CEO of Ummix Ads.',
      ],
    },
    es: {
      kicker: 'ABDI',
      title: 'Ummix Ads obtiene el 1.er lugar en el Desafio de Inovação NIB con una central de inteligencia de datos',
      summary:
        'La propuesta de una central de inteligencia territorial para la industria recibió la nota máxima del jurado y R$ 50.000 para la prueba de concepto.',
      imageAlt: 'Representantes de Ummix Ads reciben el premio del Desafio de Inovação NIB, en Brasilia',
      body: [
        'Ummix Ads obtuvo el 1.er lugar general en el Desafio de Inovação NIB, concurso de la Agência Brasileira de Desenvolvimento Industrial (ABDI), la agencia brasileña de desarrollo industrial, que selecciona soluciones innovadoras para el programa Nova Indústria Brasil. La propuesta recibió nota 20, la máxima, de los dos evaluadores del jurado.',
        'Ummix Ads también aseguró uno de los cupos de la Prueba de Concepto, con R$ 50.000 para poner la solución a prueba con la industria. El premio se entregó en Brasilia, durante Indústria 5.0, el Encuentro de la Nova Indústria Brasil. En esta edición, 46 propuestas llegaron a la etapa de pitch, divididas en cinco temáticas. Ummix Ads compitió en la de transformación digital de la industria.',
        'La propuesta es la Central de Inteligência Territorial e Dados Industriais (Central de Inteligencia Territorial y Datos Industriales). Parte de un problema común en el sector: la industria sabe lo que vendió, pero no sabe lo que cada ciudad quiere comprar. Ummix Ads mide en campo la intención de compra de la población, municipio por municipio; la industria aporta sus ventas, agregadas por municipio; y un panel cruza ambas bases para mostrar dónde hay demanda y pocas ventas.',
        '“Competimos con propuestas de todo el país y obtuvimos la nota máxima del jurado. La investigación que hacemos en las ciudades se convirtió en una herramienta para que la industria decida dónde vender y dónde invertir. Ahora toca poner la central en campo y demostrar el resultado con datos”, afirma Edy Medrado, fundador y CEO de Ummix Ads.',
      ],
    },
  },
  {
    slug: 'premio-brasil-criativo-2026',
    date: '2026-12-02',
    image: '/assets/noticias/premio-brasil-criativo.jpg',
    pt: {
      kicker: 'World Creativity Organization',
      title: 'Ummix Ads recebe o Prêmio Brasil Criativo 2026',
      summary:
        'A Ummix Ads recebeu a homenagem Criativos do Brasil, da World Creativity Organization, no 6º Prêmio Brasil Criativo.',
      imageAlt: 'Edy Medrado recebe o certificado do Prêmio Brasil Criativo 2026, em São Paulo',
      body: [
        'A World Creativity Organization prestou homenagem a Edy Medrado, da Ummix Ads, pela contribuição à criatividade brasileira, reconhecida na edição local do Prêmio Mais Criativa.',
        'A homenagem integra o Criativos do Brasil, formato especial da 6ª edição do Prêmio Brasil Criativo, e foi concedida em 2 de dezembro de 2026, em São Paulo, na cerimônia de encerramento do Ano da Criatividade no Brasil 2026.',
      ],
    },
    en: {
      kicker: 'World Creativity Organization',
      title: 'Ummix Ads receives the Prêmio Brasil Criativo 2026',
      summary:
        'Ummix Ads received the Criativos do Brasil tribute from the World Creativity Organization at the 6th Prêmio Brasil Criativo.',
      imageAlt: 'Edy Medrado receives the Prêmio Brasil Criativo 2026 certificate in São Paulo',
      body: [
        'The World Creativity Organization paid tribute to Edy Medrado, of Ummix Ads, for contributions to Brazilian creativity, recognized in the local edition of the Prêmio Mais Criativa.',
        'The tribute is part of Criativos do Brasil, a special format of the 6th edition of the Prêmio Brasil Criativo, and was presented on December 2, 2026, in São Paulo, at the closing ceremony of the Ano da Criatividade no Brasil 2026 (Year of Creativity in Brazil).',
      ],
    },
    es: {
      kicker: 'World Creativity Organization',
      title: 'Ummix Ads recibe el Prêmio Brasil Criativo 2026',
      summary:
        'Ummix Ads recibió el homenaje Criativos do Brasil, de la World Creativity Organization, en el 6.º Prêmio Brasil Criativo.',
      imageAlt: 'Edy Medrado recibe el certificado del Prêmio Brasil Criativo 2026, en São Paulo',
      body: [
        'La World Creativity Organization rindió homenaje a Edy Medrado, de Ummix Ads, por su contribución a la creatividad brasileña, reconocida en la edición local del Prêmio Mais Criativa.',
        'El homenaje forma parte de Criativos do Brasil, formato especial de la 6.ª edición del Prêmio Brasil Criativo, y se entregó el 2 de diciembre de 2026, en São Paulo, en la ceremonia de cierre del Ano da Criatividade no Brasil 2026 (Año de la Creatividad en Brasil).',
      ],
    },
  },
  {
    slug: 'galo-de-gramado',
    date: '2026-10-26',
    image: '/assets/noticias/galo-de-gramado.jpg',
    pt: {
      kicker: 'Festival de Gramado',
      title: 'Ummix Ads conquista o Galo de Bronze no Festival Mundial de Publicidade de Gramado',
      summary: 'O prêmio veio na categoria Empreendedorismo Digital, no 25º Festival Mundial de Publicidade de Gramado.',
      imageAlt: 'Edy Medrado no Prêmio Galo de Gramado',
      body: [
        'A Ummix Ads conquistou o Galo de Bronze em Empreendedorismo Digital no 25º Festival Mundial de Publicidade de Gramado.',
        'O troféu foi entregue em outubro de 2026, em Gramado (RS).',
      ],
    },
    en: {
      kicker: 'Festival de Gramado',
      title: 'Ummix Ads wins the Galo de Bronze at the Festival Mundial de Publicidade de Gramado',
      summary: 'The award came in the Digital Entrepreneurship category at the 25th Festival Mundial de Publicidade de Gramado.',
      imageAlt: 'Edy Medrado at the Galo de Gramado awards',
      body: [
        'Ummix Ads won the Galo de Bronze (Bronze Rooster) in Digital Entrepreneurship at the 25th Festival Mundial de Publicidade de Gramado.',
        'The trophy was presented in October 2026 in Gramado, Rio Grande do Sul.',
      ],
    },
    es: {
      kicker: 'Festival de Gramado',
      title: 'Ummix Ads conquista el Galo de Bronze en el Festival Mundial de Publicidade de Gramado',
      summary: 'El premio llegó en la categoría Emprendimiento Digital, en el 25.º Festival Mundial de Publicidade de Gramado.',
      imageAlt: 'Edy Medrado en el Premio Galo de Gramado',
      body: [
        'Ummix Ads conquistó el Galo de Bronze (Gallo de Bronce) en Emprendimiento Digital en el 25.º Festival Mundial de Publicidade de Gramado.',
        'El trofeo se entregó en octubre de 2026, en Gramado (Rio Grande do Sul).',
      ],
    },
  },
  {
    slug: 'desafio-brasileiro-de-ia',
    date: '2026-10-06',
    image: '/assets/noticias/desafio-brasileiro-de-ia.jpg',
    pt: {
      kicker: 'ABDI',
      title: 'Ummix Ads vence o Desafio Brasileiro de Inteligência Artificial',
      summary: 'A solução da Ummix Ads ganhou R$ 50 mil para uma prova de valor com o Grupo Vellore.',
      imageAlt: 'Vencedores do Desafio Brasileiro de Inteligência Artificial no palco da premiação',
      body: [
        'A Ummix Ads está entre as vencedoras do Desafio Brasileiro de Inteligência Artificial para o Setor Produtivo, da Agência Brasileira de Desenvolvimento Industrial (ABDI).',
        'Com o resultado, a Ummix Ads recebeu R$ 50 mil para uma prova de valor com o Grupo Vellore, colocando a solução em teste num ambiente real de negócio.',
      ],
    },
    en: {
      kicker: 'ABDI',
      title: 'Ummix Ads wins the Desafio Brasileiro de Inteligência Artificial',
      summary: 'The Ummix Ads solution won R$ 50,000 for a proof of value with Grupo Vellore.',
      imageAlt: 'Winners of the Desafio Brasileiro de Inteligência Artificial on the awards stage',
      body: [
        'Ummix Ads is among the winners of the Desafio Brasileiro de Inteligência Artificial para o Setor Produtivo (Brazilian Artificial Intelligence Challenge for the Productive Sector), run by the Agência Brasileira de Desenvolvimento Industrial (ABDI).',
        'With this result, Ummix Ads received R$ 50,000 for a proof of value with Grupo Vellore, testing the solution in a real business environment.',
      ],
    },
    es: {
      kicker: 'ABDI',
      title: 'Ummix Ads gana el Desafio Brasileiro de Inteligência Artificial',
      summary: 'La solución de Ummix Ads ganó R$ 50.000 para una prueba de valor con el Grupo Vellore.',
      imageAlt: 'Ganadores del Desafio Brasileiro de Inteligência Artificial en el escenario de la premiación',
      body: [
        'Ummix Ads está entre las ganadoras del Desafio Brasileiro de Inteligência Artificial para o Setor Produtivo (Desafío Brasileño de Inteligencia Artificial para el Sector Productivo), de la Agência Brasileira de Desenvolvimento Industrial (ABDI).',
        'Con el resultado, Ummix Ads recibió R$ 50.000 para una prueba de valor con el Grupo Vellore, poniendo la solución a prueba en un entorno real de negocio.',
      ],
    },
  },
  {
    slug: 'premio-nacional-de-inovacao',
    date: '2026-03-26',
    image: '/assets/noticias/premio-nacional-de-inovacao.jpg',
    pt: {
      kicker: 'CNI e Sebrae',
      title: 'Ummix Ads fica em 1º lugar no Prêmio Nacional de Inovação',
      summary:
        'A Ummix Ads venceu a categoria Digitalização de Negócios, na modalidade Pequeno Negócio, do 9º Prêmio Nacional de Inovação.',
      imageAlt: 'Representantes da Ummix Ads com o troféu do 9º Prêmio Nacional de Inovação',
      body: [
        'A Ummix Ads ficou em 1º lugar no 9º Prêmio Nacional de Inovação, promovido pela Confederação Nacional da Indústria (CNI) e pelo Sebrae, na categoria Digitalização de Negócios, modalidade Pequeno Negócio.',
        'Os vencedores foram anunciados em 26 de março de 2026, em São Paulo, durante o 11º Congresso de Inovação da Indústria.',
      ],
    },
    en: {
      kicker: 'CNI and Sebrae',
      title: 'Ummix Ads takes first place in the Prêmio Nacional de Inovação',
      summary:
        'Ummix Ads won the Business Digitalization category, Small Business track, of the 9th Prêmio Nacional de Inovação.',
      imageAlt: 'Ummix Ads representatives with the 9th Prêmio Nacional de Inovação trophy',
      body: [
        'Ummix Ads took first place in the 9th Prêmio Nacional de Inovação, organized by the Confederação Nacional da Indústria (CNI), Brazil’s national confederation of industry, and Sebrae, in the Business Digitalization category, Small Business track.',
        'The winners were announced on March 26, 2026, in São Paulo, during the 11th Congresso de Inovação da Indústria (Industry Innovation Congress).',
      ],
    },
    es: {
      kicker: 'CNI y Sebrae',
      title: 'Ummix Ads obtiene el 1.er lugar en el Prêmio Nacional de Inovação',
      summary:
        'Ummix Ads ganó la categoría Digitalización de Negocios, en la modalidad Pequeña Empresa, del 9.º Prêmio Nacional de Inovação.',
      imageAlt: 'Representantes de Ummix Ads con el trofeo del 9.º Prêmio Nacional de Inovação',
      body: [
        'Ummix Ads obtuvo el 1.er lugar en el 9.º Prêmio Nacional de Inovação, promovido por la Confederação Nacional da Indústria (CNI) y el Sebrae, en la categoría Digitalización de Negocios, modalidad Pequeña Empresa.',
        'Los ganadores se anunciaron el 26 de marzo de 2026, en São Paulo, durante el 11.º Congresso de Inovação da Indústria.',
      ],
    },
  },
]

// Textos fixos da seção Notícias.
export const NEWS_PAGE_COPY = {
  pt: {
    metaTitle: 'Notícias | Ummix Ads',
    metaDescription: 'Novidades da Ummix Ads: plataforma, praças, prêmios e campanhas de rádio e TV.',
    kicker: 'Notícias',
    title: 'O que está acontecendo na Ummix Ads.',
    lead: 'Plataforma, novas praças, prêmios e o que vem por aí.',
    listLabel: 'Lista de notícias',
    readMore: 'Leia a notícia',
    backToList: 'Todas as notícias',
    ctaKicker: 'Próximo passo',
    ctaTitle: 'Quer anunciar em rádio e TV com dados?',
    ctaText: 'Crie a sua conta na plataforma ou fale com a Flora, assistente da Ummix Ads, pelo WhatsApp (11) 5200-4037.',
    ctaSignup: 'Criar minha conta',
    ctaWhatsapp: 'Chamar no WhatsApp',
    moreNews: 'Mais notícias',
  },
  en: {
    metaTitle: 'News | Ummix Ads',
    metaDescription: 'Ummix Ads news: platform updates, markets, awards and radio and TV campaigns.',
    kicker: 'News',
    title: 'What’s happening at Ummix Ads.',
    lead: 'Platform updates, new markets, awards and what’s coming next.',
    listLabel: 'News list',
    readMore: 'Read the story',
    backToList: 'All news',
    ctaKicker: 'Next step',
    ctaTitle: 'Want to advertise on radio and TV with data?',
    ctaText: 'Create your account on the platform or talk to Flora, the Ummix Ads assistant, on WhatsApp at +55 11 5200-4037.',
    ctaSignup: 'Create my account',
    ctaWhatsapp: 'Message us on WhatsApp',
    moreNews: 'More news',
  },
  es: {
    metaTitle: 'Noticias | Ummix Ads',
    metaDescription: 'Novedades de Ummix Ads: plataforma, plazas, premios y campañas de radio y TV.',
    kicker: 'Noticias',
    title: 'Lo que está pasando en Ummix Ads.',
    lead: 'Plataforma, nuevas plazas, premios y lo que viene.',
    listLabel: 'Lista de noticias',
    readMore: 'Lee la noticia',
    backToList: 'Todas las noticias',
    ctaKicker: 'Próximo paso',
    ctaTitle: '¿Quieres anunciar en radio y TV con datos?',
    ctaText: 'Crea tu cuenta en la plataforma o habla con Flora, asistente de Ummix Ads, por WhatsApp al +55 11 5200-4037.',
    ctaSignup: 'Crear mi cuenta',
    ctaWhatsapp: 'Escribir por WhatsApp',
    moreNews: 'Más noticias',
  },
}

// Notícia no idioma pedido; cai no português se faltar a tradução.
export function localizeNews(item, locale) {
  const { pt, en, es, ...shared } = item
  return { ...shared, ...({ pt, en, es }[locale] ?? pt) }
}

export function findNews(slug) {
  return NEWS.find((item) => item.slug === slug) ?? null
}

const DATE_LOCALES = { pt: 'pt-BR', en: 'en-US', es: 'es' }

export function formatNewsDate(isoDate, locale = 'pt') {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString(DATE_LOCALES[locale] ?? 'pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
