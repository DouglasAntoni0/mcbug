<h1 align="center">
  <img src="docs/assets/mcbugs-qa.svg" width="100%" alt="McBugs | Automação de testes com IA, Playwright e TypeScript">
</h1>

[![CI do McBugs](https://github.com/DouglasAntoni0/mcbug/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/DouglasAntoni0/mcbug/actions/workflows/ci.yml) &nbsp; [Prompts](#como-usei-ia-para-testar-o-totem) · [Evidências](#o-que-aconteceu-com-o-pedido-5) · [Testes](#os-10-testes-automatizados) · [Execução local](#como-rodar-o-projeto)

Sou **[Douglas Antonio Miranda Dias](https://www.linkedin.com/in/douglas-antonio-qa/), QA Engineer**. Criei os testes do McBugs com **inteligência artificial**. Usei IA para desenhar os cenários, explorar o totem pelo Playwright MCP, escrever os testes em TypeScript e refatorar o código.

O McBugs simula um totem de autoatendimento de uma lanchonete. Meu objetivo foi conferir se o pedido que o cliente monta na tela chega corretamente ao banco, inclusive quando a conexão falha na hora de escolher como pagar.

| Plano de testes | Playwright MCP | GitHub Actions |
| :--- | :--- | :--- |
| [**42 casos funcionais** em 9 áreas](docs/testcases/casos-de-teste.md) | [**2 jornadas**](docs/testcases/casos-de-testes-jornada.md) e [**49 capturas**](docs/evidencias) | [**10/10 aprovados**](https://github.com/DouglasAntoni0/mcbug/actions/runs/52135969414) · 6 de interface e 4 de API |

## Como usei IA para testar o totem

Quando comecei a explorar o totem, pedi à IA que **deixasse o código para depois**. Queria ver o que acontecia no navegador a cada clique. Pedi uma captura por etapa e defini quais valores conferir na tela, nas requisições e no banco. Foi assim que encontrei uma divergência que desaparecia antes da confirmação do pedido.

Estes são os cinco prompts que usei, na ordem em que cada um entrou no trabalho.

1. **[Análise funcional](docs/promts/prompt-testcase-generator.md)** — Pedi à IA que mapeasse o sistema e descrevesse pré-condições, ações e critérios de aceite. O [catálogo de casos](docs/testcases/casos-de-teste.md) vai da escolha da modalidade até a recuperação de falhas.
2. **[Desenho das jornadas](docs/promts/prompt-testcase-generator-v2.md)** — Na segunda versão do prompt, concentrei o teste em [duas compras completas](docs/testcases/casos-de-testes-jornada.md). Variei os produtos, as quantidades, o tipo de pedido e a forma de pagamento.
3. **[Execução com Playwright MCP](docs/testcases/qa-engineer.promt.md)** — A IA operou o Chrome passo a passo e documentou os resultados. Os relatórios de [consumo no local](docs/logs/relatorio-ct001.md) e [retirada](docs/logs/relatorio-ct002.md) incluem capturas, chamadas REST e consultas ao PostgreSQL.
4. **[Geração de código com IA](docs/promts/sdet-playwright-ts.promt.md)** — Usei o histórico da exploração para gerar os [testes E2E em TypeScript](playwright/e2e/jornada.spec.ts), com localizadores por nome acessível e verificações após as ações críticas.
5. **[Refatoração com Page Object Model](docs/promts/playwright-pom.prompt.md)** — Orientei a IA a separar as ações das telas em [Page Objects](playwright/pages) e centralizar os dados nas [fixtures](playwright/fixtures). Mantive um [guia com exemplos](docs/promts/playwright-pom.md) para aplicar o mesmo padrão a outros cenários.

> **É preciso ter IA para rodar os testes?** Não. Usei o Playwright MCP (Model Context Protocol) para a IA interagir com o navegador durante a exploração. Depois de gerados e revisados, os testes em TypeScript rodam com o Playwright Test, inclusive no CI, sem chave de IA.

## O que aconteceu com o pedido #5

Na jornada **Para levar**, o cliente escolheu duas porções de Batatas Full Stack e três Fanta Warning. Tanto a confirmação quanto a consulta final ao banco mostravam o valor correto de **R$ 39,50** e o pagamento em crédito.

| Carrinho após o ajuste | Escolha do pagamento | Confirmação do pedido |
| :---: | :---: | :---: |
| [![Dois pacotes de batatas e três bebidas no carrinho](docs/evidencias/ct002/passo-16-aumento-quantidade-carrinho.png)](docs/evidencias/ct002/passo-16-aumento-quantidade-carrinho.png) | [![Pedido 5 com as opções de Pix, débito e crédito](docs/evidencias/ct002/passo-22-pagina-pagamento.png)](docs/evidencias/ct002/passo-22-pagina-pagamento.png) | [![Confirmação do pedido para levar com cartão de crédito](docs/evidencias/ct002/passo-24-pagina-confirmacao.png)](docs/evidencias/ct002/passo-24-pagina-confirmacao.png) |

O problema apareceu quando comparei os [passos 20 e 23 da exploração](https://github.com/DouglasAntoni0/mcbug/blob/ea431330dae18d9be74308aabe9421d52795aa7d/docs/logs/relatorio-ct002.md?plain=1#L188-L233). **O pedido nasceu como Pix.** O `POST` já enviava `payment_method: "pix"` antes de o cliente escolher. Só depois o `PATCH` trocava o valor para `"credit"`. Se a conexão caísse entre essas chamadas, ficaria registrado um Pix que ninguém selecionou.

Usei IA para corrigir a [criação do pedido](src/context/CartContext.tsx) e escrever o [teste de regressão CT040](playwright/e2e/regressao.spec.ts). Agora o método começa vazio. O teste simula a queda de conexão e acompanha **o mesmo ID** até a recuperação.

1. O teste interrompe o `PATCH` quando o cliente escolhe crédito.
2. Confere o aviso na tela, a possibilidade de tentar novamente e o pedido ainda pendente no banco, com `payment_method` igual a `null`.
3. Libera a rede, repete a escolha e confirma que o crédito foi gravado no pedido original.

Os relatórios preservam as evidências anteriores às correções. A suíte automatizada verifica o comportamento atual.

## Os 10 testes automatizados

Dos 42 casos funcionais documentados, selecionei quatro para testes de regressão específicos. A [suíte](playwright/e2e) também inclui duas jornadas completas e quatro testes diretos da API.

### [Jornadas de ponta a ponta](playwright/e2e/jornada.spec.ts)

| Cenário | O que o teste acompanha | Exploração com MCP |
| --- | --- | --- |
| **CT001 · Para comer aqui** | Dois Big Mock e uma Coca-Crash, total de **R$ 85,70**, Pix, orientação para aguardar a chamada e limpeza do estado ao iniciar outro pedido. | [22 passos](docs/logs/relatorio-ct001.md) · [Capturas](docs/evidencias/ct001) |
| **CT002 · Para levar** | Ao dobrar a porção de batatas no carrinho, o total passa de **R$ 28,60 para R$ 39,50**. O teste confere o crédito e as instruções de retirada. | [27 passos](docs/logs/relatorio-ct002.md) · [Capturas](docs/evidencias/ct002) |

Nas duas jornadas, escolher o método no totem mantém o pedido em `pending`. O pagamento acontece no balcão. A transição para `paid` é testada separadamente pela API.

### [Regressões de interface](playwright/e2e/regressao.spec.ts)

| Caso | Risco que o teste cobre |
| --- | --- |
| **CT013 · Sacola** | Ao abrir outro produto, a sacola deve estar na área visível antes do clique, com a quantidade correta. |
| **CT026 · Acesso direto** | Quem abre a página de pagamento sem pedido ativo precisa voltar ao início. |
| **CT039 · Falha no POST** | Se a criação falhar, o formulário deve preservar o nome. O carrinho deve manter os itens mesmo após recarregar a página. |
| **CT040 · Falha no PATCH** | Se a escolha do pagamento falhar, o cliente deve conseguir tentar novamente no mesmo pedido. |

### [API REST de pedidos](playwright/e2e/orders-api.spec.ts)

| Caso | Verificação na API e no PostgreSQL |
| --- | --- |
| **CT-API-001 · Pix** | Criar, consultar e marcar o pedido como pago. Conferir itens, total e status persistidos. |
| **CT-API-002 · Débito** | Criar sem método definido, concluir com débito e verificar a política de acesso por linha (RLS). O `DELETE` público retorna `200` com uma lista vazia. A consulta SQL confirma que a linha continua lá. |
| **CT-API-003 · Cancelamento** | Cancelar um pedido pendente com `PATCH` e confirmar `cancelled` no banco. |
| **CT-API-004 · Dados inválidos** | Enviar modalidade, pagamento e status inválidos separadamente. Conferir HTTP `400`, código PostgreSQL `23514` e o nome da restrição violada. |

## Como revisei o código gerado pela IA

Um detalhe do carrinho ilustra bem essa revisão. Há dois botões de aumentar quantidade, um para as batatas e outro para a bebida. Se o teste clicar no primeiro botão da lista, basta mudar a ordem dos produtos para ele alterar o item errado.

No [prompt de refatoração](docs/promts/playwright-pom.prompt.md), defini que o teste deveria localizar o produto pelo nome acessível. O [componente do carrinho](src/components/CartItem.tsx) associa cada item ao seu título. O [CartPage](playwright/pages/CartPage.ts) encontra essa linha e o [controle de quantidade](playwright/pages/components/QuantityControl.ts) atua dentro dela. No [CT002](playwright/e2e/jornada.spec.ts), dá para ler a ação e o resultado esperado sem conhecer o HTML da página.

```ts
await cart.increaseItemQuantity(batatasFullStack.name);
await expect(cart.itemQuantity(batatasFullStack.name)).toHaveText(
  String(batatasFullStack.updatedCartQuantity),
);
```

Na [regressão da sacola](playwright/e2e/regressao.spec.ts), tomei outro cuidado. O Playwright pode rolar a página automaticamente para clicar em um botão fora da tela. Por isso, verifico `toBeInViewport()` antes do clique. Essa asserção revelou que a página do produto herdava a rolagem do cardápio, mesmo depois de corrigido o CSS do botão.

<details>
<summary><strong>Mapa do código e das responsabilidades</strong></summary>

| Onde olhar | Responsabilidade |
| --- | --- |
| [Páginas e componentes](playwright/pages) | Ações do usuário e localização dos elementos por papel, rótulo e texto. |
| [Fixtures de páginas](playwright/fixtures/pages.fixture.ts) e [dados de teste](playwright/fixtures/test-data.ts) | Injeção de Page Objects, produtos, rotas, valores e respostas esperadas. |
| [Estado do navegador](playwright/support/app-storage.ts) | Leitura do carrinho, modalidade e pedido atual no `localStorage`. |
| [Cliente REST](playwright/support/supabase-api.ts) | Requisições diretas à API e identificação das chamadas feitas pela interface. |
| [Banco de dados](playwright/support/database.ts) | Consultas tipadas com Kysely e `pg`, tratamento dos valores decimais e acesso ao PostgreSQL. |
| [Limpeza dos pedidos](playwright/fixtures/orders.fixture.ts) | Cada teste registra o ID e o instante de criação dos próprios pedidos. No fluxo normal, aguarda 15 segundos para removê-los e confirma a exclusão por SQL e REST. Em caso de falha, tenta limpar os pedidos pendentes. |
| [Aplicação](src) e [migrations](supabase/migrations) | Totem em React, TypeScript e Vite, integrado ao Supabase. As migrations definem a tabela, as restrições e as políticas de acesso. |

</details>

## Integração contínua

O [GitHub Actions](.github/workflows/ci.yml) executa a suíte a cada push na `main`, nos pull requests destinados a ela e por acionamento manual. Cada execução usa uma instância temporária do Supabase no próprio runner Linux.

1. Instala as dependências pelo `yarn.lock` e verifica TypeScript e ESLint.
2. Aplica as migrations, gera o build e instala o Chromium.
3. Executa a suíte com [dois workers](playwright.config.ts) e publica o relatório HTML por 14 dias. Se um teste falhar, o relatório inclui o trace e, nos testes de interface, a captura de tela.

**[Execução de referência](https://github.com/DouglasAntoni0/mcbug/actions/runs/52135969414)** · 10 aprovados · 0 falhas · 0 ignorados · [Histórico do CI](https://github.com/DouglasAntoni0/mcbug/actions/workflows/ci.yml)

## Como rodar o projeto

Use **Node.js 24**, **Yarn Classic 1.22.22** e **Docker** em execução para o Supabase local. A suíte cria e exclui pedidos. Use um banco exclusivo para testes.

```bash
git clone https://github.com/DouglasAntoni0/mcbug.git
cd mcbug
corepack enable
yarn install --frozen-lockfile
yarn playwright install chromium
yarn supabase start
yarn supabase status -o env
```

Crie o arquivo `.env.local` na raiz e preencha as três variáveis com os valores indicados pelo último comando. Use a URL base do projeto, sem `/rest/v1`.

```dotenv
VITE_SUPABASE_URL=<API_URL>
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=<ANON_KEY>
DATABASE_URL=<DB_URL>
```

Use a chave pública no frontend. Mantenha a conexão PostgreSQL sem o prefixo `VITE_`. O arquivo `.env.local` fica fora do Git.

```bash
yarn typecheck
yarn lint
yarn build
yarn test:e2e
yarn playwright show-report
```

| Para explorar | Comando |
| --- | --- |
| Abrir o totem em [localhost:3000](http://localhost:3000) | `yarn dev` |
| Assistir às duas jornadas | `yarn test:e2e jornada.spec.ts --headed` |
| Reproduzir a falha de pagamento | `yarn test:e2e -g CT040 --headed` |
| Rodar apenas os testes REST | `yarn test:e2e orders-api.spec.ts` |

O Playwright inicia seu próprio servidor em `127.0.0.1:4173`. Deixe essa porta livre.

<details>
<summary><strong>Usar um projeto de testes hospedado no Supabase</strong></summary>

Substitua a inicialização local do Supabase pelas etapas abaixo. Confira o projeto e as migrations listadas na simulação antes de aplicar as mudanças.

```bash
yarn supabase login
yarn supabase link --project-ref seu-project-ref
yarn supabase db push --dry-run
yarn supabase db push
yarn supabase migration list
```

No `.env.local`, use a URL e a chave publicável desse projeto. Para o PostgreSQL, use a conexão do Session Pooler em `DATABASE_URL` ou informe `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD`. Coloque a senha entre aspas simples se ela contiver caracteres especiais.

Para validar o certificado do servidor, baixe a [CA do Supabase](https://supabase.com/docs/guides/platform/ssl-enforcement) nas configurações do banco e salve em `supabase/prod-ca-2021.crt`. O arquivo está no `.gitignore`.

</details>

## Autoria e créditos

Concluí as 14 aulas de [Testando o Totem do Méqui com Playwright e IA](https://www.udemy.com/course/testando-o-totem-do-mequi-com-playwright-e-ia/), de **Fernando Papito**, do **Projeto TestBeyond**. A [aplicação-base McBugs](https://github.com/TBCodeBase/mcbugs) é do autor e da escola. [Termos de uso](COPYRIGHT.md).

Neste portfólio, reuni o trabalho de QA que conduzi com IA e ampliei o projeto com testes diretos de API, simulações de falha de rede, correções no checkout e integração contínua com Supabase isolado.

**Douglas Antonio Miranda Dias** · QA Engineer · [GitHub](https://github.com/DouglasAntoni0) · [LinkedIn](https://www.linkedin.com/in/douglas-antonio-qa/)
