# McBugs | Portfólio de QA com Playwright e IA

Sou **Douglas Antonio Miranda Dias**, QA Engineer. Este repositório acompanha minha evolução em automação de testes usando um totem de autoatendimento como laboratório. Escolhi esse fluxo porque um pedido pode parecer correto na tela e ainda chegar ao banco com o total, a modalidade ou o status errado. Quero testar a jornada inteira, da primeira escolha no cardápio à confirmação do pedido.

**Projeto de estudo em andamento.** Vou acrescentar cenários, automações e evidências conforme avançar no curso.

## O que já validei

- **Ambiente próprio no Supabase.** Projeto vinculado pela CLI, com as duas migrations aplicadas e conferidas no histórico remoto.
- **Integração com o banco.** URL base corrigida no ambiente local, acesso à tabela `orders` validado pelo cliente JavaScript do Supabase (`HTTP 200`) e conexão SQL direta ao PostgreSQL via Session Pooler usando **Kysely** e `pg`.
- **Build da aplicação.** Compilação concluída com Vite. A base usa React, TypeScript e PostgreSQL via Supabase.
- **Casos de teste manuais.** 42 casos funcionais por área e 2 casos de jornada completa, escritos com apoio de IA a partir de prompts que mantenho versionados no repositório.
- **Execução manual via Playwright MCP.** As 2 jornadas completas (`CT001` e `CT002`) foram executadas passo a passo em navegador visível, com 49 screenshots de evidência, auditoria de `localStorage`, inspeção das requisições REST (`POST` e `PATCH`) e conferência direta dos pedidos gravados no Supabase.
- **Automação E2E com Playwright e TypeScript (`CT001`).** Suíte estruturada em **Page Object Model** ([`playwright/pages`](playwright/pages) e [`playwright/fixtures`](playwright/fixtures)) em Chrome Headed ([`playwright.config.ts`](playwright.config.ts)), com melhorias semânticas de acessibilidade em [`QuantityControl.tsx`](src/components/QuantityControl.tsx) e [`CartItem.tsx`](src/components/CartItem.tsx), interceptação das requisições REST (`POST` e `PATCH`) do Supabase ([`supabase-api.ts`](playwright/support/supabase-api.ts)), consulta SQL direta ao PostgreSQL com Kysely e `pg` ([`database.ts`](playwright/support/database.ts)) e validação dos 22 passos da jornada "Para comer aqui" com Pix em [`jornada.spec.ts`](playwright/e2e/jornada.spec.ts), aprovada inclusive em execuções paralelas repetidas (`--repeat-each=3`).

## Como vou conduzir os testes

Meu foco é transformar regras de negócio em verificações que outra pessoa consiga reproduzir. Em uma jornada de compra, quero conseguir explicar qual risco cada teste cobre, qual resultado é esperado e o que uma falha revela sobre o fluxo.

| Prioridade de teste | O que quero verificar |
| --- | --- |
| Carrinho e total | Se alterar quantidades ou remover itens recalcula o total corretamente. |
| Modalidade do pedido | Se a escolha entre consumir no local e levar acompanha o pedido até a confirmação. |
| Pagamento | Se Pix, débito e crédito registram o método escolhido e o status esperado. |
| Persistência | Se os itens, valores e status exibidos ao cliente correspondem ao pedido registrado. |

Antes de escrever o código de automação, validei as jornadas manualmente com **Playwright MCP** para observar o comportamento real da interface, da rede e do banco. Na automação da jornada `CT001` em **Playwright e TypeScript**, adotei a separação estrita do **Page Object Model**: Page Objects puros apenas com locators acessíveis (`getByRole`, `getByLabel`) e ações de negócio, enquanto todas as asserções nativas com *auto-retry* e a validação direta de persistência via **Kysely** permanecem no `.spec.ts`. Os próximos passos são automatizar a jornada `CT002` e evoluir para os demais cenários funcionais e de borda com apoio de IA.

## Documentação e suíte de testes

Antes de automatizar, mapeei o comportamento esperado do totem em casos de teste manuais no modelo tradicional (objetivo, pré-condições, passos, resultados esperados e critérios de aceitação) e executei as duas jornadas principais com evidências passo a passo.

| Documento | Conteúdo |
| --- | --- |
| [Casos de teste funcionais](docs/testcases/casos-de-teste.md) | 42 casos em 9 áreas: navegação, menu, detalhes do produto, carrinho, finalização, pagamento, confirmação, persistência no `localStorage` e tratamento de erros. |
| [Casos de teste de jornada](docs/testcases/casos-de-testes-jornada.md) | 2 jornadas de ponta a ponta: "Para comer aqui" com Pix (`CT001`) e "Para levar" com cartão de crédito (`CT002`), incluindo a conferência do pedido gravado no banco. |
| [Prompt de geração v1](docs/promts/prompt-testcase-generator.md) | Prompt usado para levantar o mapeamento funcional completo. |
| [Prompt de geração v2](docs/promts/prompt-testcase-generator-v2.md) | Versão focada nas duas jornadas completas. |
| [Prompt de execução manual (Playwright MCP)](docs/testcases/qa-engineer.promt.md) | Instruções para executar cada passo manualmente em Chrome visível via Playwright MCP, validando estado e capturando screenshots sem gerar código de automação. |
| [Prompt de automação SDET (Playwright + TS)](docs/promts/sdet-playwright-ts.promt.md) | Fluxo em duas fases (exploração manual via MCP seguida de implementação), hierarquia de localizadores acessíveis, asserções nativas com *auto-retry* e isolamento entre testes. |
| [Prompt de refatoração POM (Playwright + TS)](docs/promts/playwright-pom.prompt.md) | Prompt reutilizável em 4 fases (análise do código, implementação POM, execução com repetição e autorrevisão) com Regra de Escape para testabilidade acessível. |
| [Guia de referência — Page Object Model](docs/promts/playwright-pom.md) | Padrão canônico de Page Object puro (somente locators e ações), injeção tipada via fixtures, dados centralizados e seleção de itens repetidos por escopo. |
| [Relatório E2E — CT001](docs/logs/relatorio-ct001.md) | Execução dos 22 passos da jornada "Para comer aqui" com Pix, auditoria de rede/`localStorage`, validação no Supabase e [22 screenshots de evidência](docs/evidencias/ct001). |
| [Relatório E2E — CT002](docs/logs/relatorio-ct002.md) | Execução dos 27 passos da jornada "Para levar" com troca de categorias, ajuste de quantidade no carrinho, cartão de crédito e [27 screenshots de evidência](docs/evidencias/ct002). |

### Suíte automatizada (`playwright/`)

| Arquivo | Conteúdo |
| --- | --- |
| [playwright.config.ts](playwright.config.ts) | Configuração do Playwright (`testDir: './playwright/e2e'`, `baseURL: 'http://localhost:3000'`, `webServer` com `yarn dev`, Chrome Headed, reporter HTML e carregamento automático do `.env.local`). |
| [jornada.spec.ts](playwright/e2e/jornada.spec.ts) | Narrativa E2E dos 22 passos da jornada "Para comer aqui" com Pix, agrupada em `test.step()`, incluindo inspeção de `localStorage`, interceptação de `POST`/`PATCH` e consulta direta ao PostgreSQL via Kysely. Apenas asserções; ações via Page Objects. |
| [pages/](playwright/pages) | Um Page Object por tela (`HomePage`, `MenuPage`, `ProductPage`, `CartPage`, `PaymentPage`, `PaymentConfirmPage`) e Component Objects compartilhados (`components/CheckoutDrawer`, `components/QuantityControl`). Somente locators e ações. |
| [fixtures/](playwright/fixtures) | [`pages.fixture.ts`](playwright/fixtures/pages.fixture.ts) (injeção tipada dos Page Objects e da instância Kysely `db` via `test.extend`, com teardown automático `db.destroy()`) e [`test-data.ts`](playwright/fixtures/test-data.ts) (todos os dados do cenário, rotas, cópias de interface, chaves de storage e payloads esperados). |
| [database.ts](playwright/support/database.ts) | Schema tipado de `public.orders` e cliente PostgreSQL com Kysely + `pg` (`createDb`, `findOrderById`), suporte a `DATABASE_URL` ou variáveis `DB_*`, SSL automático e normalização de `DECIMAL(10,2)`. |
| [supabase-api.ts](playwright/support/supabase-api.ts) | Tipagens (`OrderRecord`, `OrderItemRecord`) e helpers (`isOrdersEndpoint`, `createdOrderId`) para interceptar as requisições REST (`POST`/`PATCH`) da tabela `orders` do Supabase. |
| [app-storage.ts](playwright/support/app-storage.ts) | Helpers (`readOrderType`, `readCartItems`, `readCurrentOrder`) para leitura das chaves de estado do totem no `localStorage`. |
| [regex.ts](playwright/support/regex.ts) | Utilitários (`escapeRegExp`, `looseText`) para montar expressões regulares seguras e tolerantes ao espaço não separável (`U+00A0`) gerado por `Intl.NumberFormat('pt-BR')`. |

As jornadas foram priorizadas na automação com Playwright porque passam pelas quatro prioridades da tabela acima em um único fluxo.

## Principais achados nas jornadas manuais

Mesmo com os critérios funcionais principais atendidos nos cenários `CT001` e `CT002`, a inspeção combinada de interface, rede, `localStorage` e banco revelou pontos importantes para acompanhar na automação:

- **Método de pagamento provisório no banco (`src/pages/Cart.tsx`).** Ao finalizar o carrinho, o pedido é criado em `public.orders` com `payment_method: "pix"` antes de o cliente escolher como vai pagar em `/payment` — embora o schema aceite `NULL`. Se o cliente abandonar a tela ou o `PATCH` falhar (risco evidente no `CT002`, pago com cartão de crédito), o pedido permanece registrado incorretamente como Pix.
- **Atalho da sacola oculto na página de produto (`src/pages/ProductDetail.tsx`).** Quando há itens no carrinho, o botão superior da sacola combina as classes `absolute top-4 right-4 relative`. A classe `relative` sobrescreve `absolute` e desloca o botão para fora do container `overflow-hidden`, deixando o atalho invisível.
- **Regravação residual no `localStorage` (`src/context/CartContext.tsx`).** Ao iniciar um novo pedido (`resetOrder`), `mcbugs-order-type` e `mcbugs-current-order` são removidos, mas o `useEffect` de persistência regrava `mcbugs-cart-items` como `"[]"` logo após o `removeItem`.
- **Acessibilidade e fluidez de navegação.** Durante a refatoração para Page Object Model, duas melhorias pontuais foram aplicadas no produto: os botões `+`/`-` e o contador de quantidade em [`QuantityControl.tsx`](src/components/QuantityControl.tsx) ganharam `aria-label` e `role="status"`, e os itens do carrinho em [`CartItem.tsx`](src/components/CartItem.tsx) passaram a usar `<article aria-labelledby>` vinculado ao `<h3>` do produto, permitindo escopar cada linha de forma acessível sem índices de DOM nem `data-testid`. Os botões de ícone restantes (voltar e remover item), a duplicação de nome acessível nos cartões da tela inicial e o retorno de `/product/:id` sempre para a aba `Lanches` seguem pendentes.

## Como executar o totem

Use Node.js 22 ou superior, Yarn Classic e um projeto de testes no Supabase. A CLI do Supabase já faz parte das dependências de desenvolvimento.

```bash
git clone https://github.com/DouglasAntoni0/mcbug.git
cd mcbug
yarn install --frozen-lockfile
```

Crie um arquivo `.env.local` na raiz com a URL base, a chave publicável do seu projeto e as credenciais PostgreSQL do **Session Pooler (IPv4)** do Supabase (sem prefixo `VITE_`, para não expor a senha do banco no bundle do frontend). Substitua `seu-project-ref` e `sua-senha` pelos dados do seu projeto.

```dotenv
VITE_SUPABASE_URL=https://seu-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=sua-chave-publicavel
VITE_SUPABASE_PROJECT_ID=seu-project-ref

DB_HOST=aws-2-us-east-1.pooler.supabase.com
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres.seu-project-ref
DB_PASSWORD='sua-senha'
```

Use aspas simples em `DB_PASSWORD` quando a senha contiver caracteres especiais como `#` ou `$` — assim o `process.loadEnvFile` do Node preserva a senha inteira sem precisar de URL-encoding. Como alternativa, também é possível informar uma única variável `DATABASE_URL`.

Para preparar o banco, use o mesmo identificador no comando `link`. Confira as [migrations](supabase/migrations) previstas na simulação antes de confirmar o envio.

```bash
yarn supabase login
yarn supabase link --project-ref seu-project-ref
yarn supabase db push --dry-run
yarn supabase db push
yarn supabase migration list
```

Inicie o totem com `yarn dev` e abra [localhost:3000](http://localhost:3000) ou a URL indicada pelo Vite. Para gerar o build, execute `yarn build`.

## Como executar os testes automatizados

Os testes carregam automaticamente o `.env.local` (variáveis `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY` e `DB_*` ou `DATABASE_URL`), rodam em Google Chrome visível (`headless: false`) e sobem o totem em `http://localhost:3000` via `webServer` (`yarn dev`); se ele já estiver aberto localmente, o servidor existente é reutilizado.

```bash
yarn playwright install
yarn test:e2e playwright/e2e/jornada.spec.ts
yarn test:e2e playwright/e2e/jornada.spec.ts --repeat-each=3
yarn lint
yarn playwright test --ui
yarn playwright show-report
```

## Curso e créditos

Este estudo acompanha o curso **Testando o Totem do Méqui com Playwright e IA**, ministrado por **Fernando Papito**, do **Projeto TestBeyond**. [Curso na Udemy](https://www.udemy.com/course/testando-o-totem-do-mequi-com-playwright-e-ia/)

A aplicação-base McBugs é de **Fernando Papito e do Projeto TestBeyond**. Meu trabalho neste repositório é preparar o ambiente, definir a estratégia de testes e documentar a evolução da automação. [Repositório original](https://github.com/TBCodeBase/mcbugs) · [Termos de uso da aplicação-base](COPYRIGHT.md)

**Douglas Antonio Miranda Dias · QA Engineer**

[GitHub](https://github.com/DouglasAntoni0) · [LinkedIn](https://www.linkedin.com/in/douglas-antonio-qa/)
