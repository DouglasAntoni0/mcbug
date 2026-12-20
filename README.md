# McBugs | Portfólio de QA com Playwright e IA

Sou **Douglas Antonio Miranda Dias**, QA Engineer. Este repositório acompanha minha evolução em automação de testes usando um totem de autoatendimento como laboratório. Escolhi esse fluxo porque um pedido pode parecer correto na tela e ainda chegar ao banco com o total, a modalidade ou o status errado. Quero testar a jornada inteira, da primeira escolha no cardápio à confirmação do pedido.

**Projeto de estudo em andamento.** Vou acrescentar cenários, automações e evidências conforme avançar no curso.

## O que já validei

- **Ambiente próprio no Supabase.** Projeto vinculado pela CLI, com as duas migrations aplicadas e conferidas no histórico remoto.
- **Integração com o banco.** URL base corrigida no ambiente local e acesso à tabela `orders` validado pelo cliente JavaScript do Supabase, com resposta HTTP `200`.
- **Build da aplicação.** Compilação concluída com Vite. A base usa React, TypeScript e PostgreSQL via Supabase.
- **Casos de teste manuais.** 42 casos funcionais por área e 2 casos de jornada completa, escritos com apoio de IA a partir de prompts que mantenho versionados no repositório.
- **Execução manual via Playwright MCP.** As 2 jornadas completas (`CT001` e `CT002`) foram executadas passo a passo em navegador visível, com 49 screenshots de evidência, auditoria de `localStorage`, inspeção das requisições REST (`POST` e `PATCH`) e conferência direta dos pedidos gravados no Supabase.
- **Automação E2E com Playwright e TypeScript (`CT001`).** Suíte configurada com `@playwright/test` em Chrome Headed ([`playwright.config.ts`](playwright.config.ts)), cliente auxiliar para consulta direta à API REST do Supabase ([`playwright/support/supabase-api.ts`](playwright/support/supabase-api.ts)) e automação dos 22 passos da jornada "Para comer aqui" com Pix ([`playwright/e2e/ct001-jornada-comer-aqui.spec.ts`](playwright/e2e/ct001-jornada-comer-aqui.spec.ts)), validando interface, `localStorage`, payloads HTTP (`POST` e `PATCH`) e o registro persistido em `public.orders`.

## Como vou conduzir os testes

Meu foco é transformar regras de negócio em verificações que outra pessoa consiga reproduzir. Em uma jornada de compra, quero conseguir explicar qual risco cada teste cobre, qual resultado é esperado e o que uma falha revela sobre o fluxo.

| Prioridade de teste | O que quero verificar |
| --- | --- |
| Carrinho e total | Se alterar quantidades ou remover itens recalcula o total corretamente. |
| Modalidade do pedido | Se a escolha entre consumir no local e levar acompanha o pedido até a confirmação. |
| Pagamento | Se Pix, débito e crédito registram o método escolhido e o status esperado. |
| Persistência | Se os itens, valores e status exibidos ao cliente correspondem ao pedido registrado. |

Antes de escrever o código de automação, validei as jornadas manualmente com **Playwright MCP** para observar o comportamento real da interface, da rede e do banco. A partir desse mapeamento, já iniciei a automação em **Playwright e TypeScript** pela jornada `CT001`, priorizando localizadores acessíveis (`getByRole`, `getByLabel`), asserções nativas com *auto-retry* e validação ponta a ponta até o banco de dados. Os próximos passos são automatizar a jornada `CT002` e evoluir para os demais cenários funcionais e de borda com apoio de IA.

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
| [Relatório E2E — CT001](docs/logs/relatorio-ct001.md) | Execução dos 22 passos da jornada "Para comer aqui" com Pix, auditoria de rede/`localStorage`, validação no Supabase e [22 screenshots de evidência](docs/evidencias/ct001). |
| [Relatório E2E — CT002](docs/logs/relatorio-ct002.md) | Execução dos 27 passos da jornada "Para levar" com troca de categorias, ajuste de quantidade no carrinho, cartão de crédito e [27 screenshots de evidência](docs/evidencias/ct002). |

### Suíte automatizada (`playwright/`)

| Arquivo | Conteúdo |
| --- | --- |
| [playwright.config.ts](playwright.config.ts) | Configuração do Playwright (`testDir: './playwright/e2e'`, `baseURL: 'http://localhost:3000'`, Chrome Headed, reporter HTML e carregamento do `.env.local`). |
| [ct001-jornada-comer-aqui.spec.ts](playwright/e2e/ct001-jornada-comer-aqui.spec.ts) | Automação E2E dos 22 passos da jornada "Para comer aqui" com Pix, incluindo inspeção de `localStorage`, interceptação de `POST`/`PATCH` e conferência do pedido no Supabase. |
| [supabase-api.ts](playwright/support/supabase-api.ts) | Tipagens (`OrderRecord`, `OrderItemRecord`) e helper REST para consultar a tabela `orders` no Supabase via `APIRequestContext`. |

As jornadas foram priorizadas na automação com Playwright porque passam pelas quatro prioridades da tabela acima em um único fluxo.

## Principais achados nas jornadas manuais

Mesmo com os critérios funcionais principais atendidos nos cenários `CT001` e `CT002`, a inspeção combinada de interface, rede, `localStorage` e banco revelou pontos importantes para acompanhar na automação:

- **Método de pagamento provisório no banco (`src/pages/Cart.tsx`).** Ao finalizar o carrinho, o pedido é criado em `public.orders` com `payment_method: "pix"` antes de o cliente escolher como vai pagar em `/payment` — embora o schema aceite `NULL`. Se o cliente abandonar a tela ou o `PATCH` falhar (risco evidente no `CT002`, pago com cartão de crédito), o pedido permanece registrado incorretamente como Pix.
- **Atalho da sacola oculto na página de produto (`src/pages/ProductDetail.tsx`).** Quando há itens no carrinho, o botão superior da sacola combina as classes `absolute top-4 right-4 relative`. A classe `relative` sobrescreve `absolute` e desloca o botão para fora do container `overflow-hidden`, deixando o atalho invisível.
- **Regravação residual no `localStorage` (`src/context/CartContext.tsx`).** Ao iniciar um novo pedido (`resetOrder`), `mcbugs-order-type` e `mcbugs-current-order` são removidos, mas o `useEffect` de persistência regrava `mcbugs-cart-items` como `"[]"` logo após o `removeItem`.
- **Acessibilidade e fluidez de navegação.** Botões de ícone (voltar, `-`, `+` e remover item) não possuem `aria-label` — o que exigiu uma exceção documentada de localizador nos botões `+`/`-` em [`ct001-jornada-comer-aqui.spec.ts`](playwright/e2e/ct001-jornada-comer-aqui.spec.ts) —, os cartões da tela inicial duplicam o nome acessível (`alt` da imagem somado ao texto do botão) e o retorno de `/product/:id` para `/menu` volta sempre para a aba padrão `Lanches`.

## Como executar o totem

Use Node.js 22 ou superior, Yarn Classic e um projeto de testes no Supabase. A CLI do Supabase já faz parte das dependências de desenvolvimento.

```bash
git clone https://github.com/DouglasAntoni0/mcbug.git
cd mcbug
yarn install --frozen-lockfile
```

Crie um arquivo `.env.local` na raiz com a URL base e a chave publicável do seu projeto. Substitua `seu-project-ref` pelo identificador exibido no painel do Supabase.

```dotenv
VITE_SUPABASE_URL=https://seu-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=sua-chave-publicavel
VITE_SUPABASE_PROJECT_ID=seu-project-ref
```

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

Os testes utilizam as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY` carregadas automaticamente do arquivo `.env.local`, rodam em Google Chrome visível (`headless: false`) e exigem o totem em execução em `http://localhost:3000` (`yarn dev` aberto em outro terminal).

```bash
yarn playwright install
yarn playwright test playwright/e2e/ct001-jornada-comer-aqui.spec.ts
yarn playwright test --ui
yarn playwright show-report
```

## Curso e créditos

Este estudo acompanha o curso **Testando o Totem do Méqui com Playwright e IA**, ministrado por **Fernando Papito**, do **Projeto TestBeyond**. [Curso na Udemy](https://www.udemy.com/course/testando-o-totem-do-mequi-com-playwright-e-ia/)

A aplicação-base McBugs é de **Fernando Papito e do Projeto TestBeyond**. Meu trabalho neste repositório é preparar o ambiente, definir a estratégia de testes e documentar a evolução da automação. [Repositório original](https://github.com/TBCodeBase/mcbugs) · [Termos de uso da aplicação-base](COPYRIGHT.md)

**Douglas Antonio Miranda Dias · QA Engineer**

[GitHub](https://github.com/DouglasAntoni0) · [LinkedIn](https://www.linkedin.com/in/douglas-antonio-qa/)
