# Nova home: prévia para aprovação

Prévia navegável da nova home do site, no design system oficial (tokens, logo, Espectro, ícones pixel). Primeira versão aprovada pelo Edy em 24/11/2026; ajustes revisados com o Edy em 21 e 22/12/2026 (tarefa #5631).

## Como abrir

O simulador carrega `cidades.json` e `veiculos/lista.json`, então abra por um servidor local (abrir o arquivo direto no navegador não carrega as listas):

```
npx serve prototipos/nova-home
```

## O que tem na página (nesta ordem)

1. **Topo:**
   - menu: Simulador, Canais e formatos, Como funciona, Para quem, Cashback, Partners, Notícias, Cadastre seu veículo;
   - em telas menores o menu vai para uma segunda linha; no celular ele desliza para o lado.
2. **Hero:**
   - texto deixando claro que dá para comprar um canal só ou vários juntos;
   - quadro "Monte o seu plano" com dois grupos, Digital (Matéria Patrocinada, Pré-roll) e Rádio e televisão;
   - cada canal leva ao simulador já com aquele canal marcado.
3. **Reconhecimentos:**
   - cartões com foto e o logo da entidade, em ordem alfabética pela entidade: ABDI (carrossel com setas e 3 prêmios), ALAP e Festival de Gramado, CNI e Sebrae, Finep, Fundação Brasileira de Marketing, World Creativity Organization;
   - link "Ver todos os prêmios" para `/premios`.
4. **Simulador** (ver regras abaixo).
5. **Canais e formatos de mídia:** grupos Digital e Rádio e televisão; cada cartão tem "Simular este canal".
6. **Como funciona, Por que a Ummix, Para quem:**
   - Para quem tem três cartões: anunciante; agência, agência digital e gestor de tráfego; veículo.
7. **Conheça também:** Cadastre seu veículo (`/monetize`), Cashback, Notícias, Partners e Prêmios.
8. **Perguntas frequentes e chamada final.**
9. **Rodapé:** com links para as mesmas páginas.

## Regras do simulador

- **Canais sempre em ordem alfabética:** Matéria Patrocinada, Pré-roll, Rádio, Televisão.
- **Compra mínima: 1.000 impressões por inserção** (decisão do Edy, 22/12/2026).
  - **Digital:** 1.000 impressões.
  - **Rádio e TV:** 1.000 impressões × inserções por pessoa única. No rádio, com 66 inserções, são 66.000 impressões, ou seja, 1.000 usuários únicos.
  - Em reais: CPM segmentado × inserções por pessoa única (no digital, só o CPM). Ex. com a peça de 30" e só a cidade escolhida: rádio, 66 inserções × R$ 33 = R$ 2.178; TV, 35 inserções × R$ 132 = R$ 4.620.
  - Abaixo do mínimo, os campos continuam na tela e editáveis: a pessoa digita qualquer número e aparece só o aviso da compra mínima. Nunca bloquear nem apagar o que ela está digitando.
- **Preço por CPM:**

  | Canal | CPM base |
  |---|---|
  | Matéria Patrocinada | R$ 100 |
  | Pré-roll | R$ 133,34 (30") |
  | Rádio | R$ 30 |
  | TV | R$ 120 |

  - Cada filtro com alguma opção marcada soma +10%.
  - **Rádio e TV: a cidade conta como um filtro** (+10%, uma vez só, não importa quantas cidades), igual à plataforma. No digital, a cidade não muda o preço.
  - **Duração da peça:**
    - rádio e TV: 7" ×0,5 · 15" ×0,7 · 30" ×1 · 45" ×1,3 · 60" ×1,5;
    - pré-roll: também 5" ×0,4 (proposta, a confirmar).
  - **Testemunhal:** ×2 no preço, mas a tela mostra só "Testemunhal", sem o acréscimo.
  - **Tamanho da Matéria Patrocinada** (proposta, a confirmar):
    - até 2.000 caracteres e 2 fotos ×1 · 3.000 e 3 fotos ×1,2 · 4.000 e 4 fotos ×1,4 · 5.000 e 5 fotos ×1,6;
    - título até 80 caracteres e subtítulo até 160.
- **Nomes únicos na tela** (não usar sinônimos):
  - **CPM segmentado**;
  - **Impressões segmentadas** e **Custo por impressão**, em todos os canais (não usar "visualizações");
  - **Usuários únicos segmentados**;
  - **Inserções por pessoa única**.
- **Contas:**
  - impressões = investimento ÷ CPM × 1.000;
  - usuários únicos = impressões ÷ inserções por pessoa única;
  - o rádio começa com 66 inserções por pessoa única e a TV com 35;
  - no digital, usuários únicos = impressões.
- **Investimento:** campo para digitar, aceita centavos, sincronizado com a barra.
- **Campos editáveis no resultado:**
  - impressões, inserções por pessoa única e usuários únicos podem ser editados;
  - mudar impressões ou usuários únicos recalcula o investimento;
  - mudar inserções recalcula os usuários únicos.
- **Cidades e estados:**
  - **pré-roll e Matéria Patrocinada:** qualquer município (`cidades.json`, IBGE) ou o estado inteiro;
  - **rádio e TV:** só as praças, que são Goiânia, Aparecida de Goiânia, Anápolis, Rio Verde, Jataí, Quirinópolis e São Paulo (em abertura), com o atalho "Goiás (todas as praças)".
- **Filtros de pré-roll:**
  - formato: áudio (rádios e rádios web) ou vídeo;
  - gênero do veículo, em ordem alfabética;
  - faixa horária: Madrugada, Manhã, Tarde, Noite.
- **Filtros da Matéria Patrocinada:** editoria, em ordem alfabética.
- **Filtros de rádio e TV:**
  - **Origem:** os do painel do Tableau (Painel de Comunicação Rádio e TV, 21/12/2026), em 8 grupos.
  - **O que fica de fora:** "Prefiro não responder", respostas em branco e "Não sei / não respondeu".
  - **Ordem:** grupos e filtros em ordem alfabética (Agro primeiro). As opções dentro do filtro também, exceto onde a ordem natural faz mais sentido (idade, renda, escolaridade, faixas de valor, ciclo); "Outros" no fim.
  - **Intenções** ("Pretende comprar imóvel" etc.) são um botão só, liga ou desliga, que vale "sim".
  - **Região da cidade** muda conforme a praça escolhida (regiões do Tableau).
  - **Cidade de nascimento** é um campo com busca entre os municípios do Brasil.
- **Veículos:**
  - título "Veículos com este inventário disponível";
  - **vêm da base de pesquisa da Ummix (out/2025)**: aparecem só os citados na praça escolhida, em ordem alfabética, com a frequência embaixo do nome (separa homônimas). O campo `pracas` da lista diz em quais praças; não há sorteio nem nome genérico;
  - aparecem 9 e o botão "Ver todos os N veículos" abre o resto; sem logo, o bloco mostra "FM" ou "TV" e o nome;
  - em cidade fora da pesquisa, a lista não aparece e a nota diz que os veículos são definidos no plano final;
  - **a lista mora na pasta `veiculos/`** (`lista.json` + `logos/`). Ela é gerada da planilha de veículos da Ummix: não editar à mão. Ao trocar a lista, mudar o `?v=` do `fetch`;
  - **na versão final, o ideal é ler o cadastro de veículos da plataforma.** Ele já tem nome, cidade e logo, e a rota do logo já é aberta; falta uma rota pública, só de leitura, que devolva nome, frequência e logo dos veículos ativos por cidade (a atual, `GET /media-vehicles/region`, exige login);
  - a nota avisa que a entrega pode ser nesses ou em outros veículos com o mesmo perfil;
  - **sem afinidade, nota ou ranking, e sem cidade**;
  - entram também as emissoras religiosas, públicas, universitárias e comunitárias. A legenda mostra "FM" ou, em frequência sem vírgula (ex.: 1.270), "AM".

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | A prévia completa. O CSS e o script do simulador ficam no próprio arquivo, legíveis; logos de canais e ícones, embutidos |
| `img/` | Fotos dos prêmios (800×450) e logos das entidades (`img/logos/`) |
| `cidades.json` | 5.571 municípios do IBGE |
| `veiculos/lista.json` | Nome, tipo, frequência, praças e logo dos veículos |
| `veiculos/logos/` | Logos dos veículos (PNG até 260×120) |

## Para colocar no ar

- **Home:**
  - recriar em React (`src/App.jsx` e `src/components/home/`) com os componentes de `src/ds/` e o conteúdo nos 3 idiomas (`src/home-copy.js`);
  - o simulador pode virar um componente próprio que lê `cidades.json` e a pasta `veiculos/` de `public/`.
- **Outros ajustes no site:**
  - a página `/monetize` passa a ser **"Cadastre seu veículo"**, no novo modelo; os links da home já usam esse nome e ainda apontam para `/monetize`;
  - na plataforma, a compra mínima é de 1.000 impressões por inserção: em rádio e TV continua sendo 1.000 usuários únicos (nada muda); no digital, 1.000 impressões.
