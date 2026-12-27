# McBugs · Automação de testes com Playwright e TypeScript

[![CI](https://github.com/DouglasAntoni0/mcbug/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/DouglasAntoni0/mcbug/actions/workflows/ci.yml)
[![LinkedIn de Douglas Antonio Miranda Dias](https://img.shields.io/badge/LinkedIn-Douglas_Antonio-0A66C2?logo=linkedin)](https://www.linkedin.com/in/douglas-antonio-qa/)

**Douglas Antonio Miranda Dias · QA Engineer**

Ao testar um pedido para levar, escolhi cartão de crédito. A confirmação estava certa, o total batia e o banco mostrava crédito. Mesmo assim, encontrei um problema. **Por alguns segundos, aquele pedido tinha sido registrado como Pix.**

Descobri isso comparando a requisição de criação com a de pagamento. Se o cliente saísse naquela hora ou a conexão caísse, o pedido ficaria com um método que ele nunca escolheu. [Registrei o achado no CT002](docs/logs/relatorio-ct002.md), corrigi a criação do pedido e transformei a falha em um [teste de regressão](playwright/e2e/regressao.spec.ts). Hoje o teste interrompe a atualização de pagamento, consulta o PostgreSQL e verifica se o cliente consegue tentar de novo com o mesmo pedido.

É o tipo de trabalho que gosto de fazer em QA. Entender onde uma decisão do cliente pode se perder e criar um teste que mostre exatamente em que ponto isso aconteceu.

## O que eu testei

Documentei [42 casos funcionais em 9 áreas](docs/testcases/casos-de-teste.md) e [duas jornadas completas](docs/testcases/casos-de-testes-jornada.md). Executei as jornadas manualmente com Playwright MCP e registrei **49 capturas de tela**. A suíte automatizada tem **10 testes**, distribuídos em três arquivos.

| Suíte | Testes | O que verifico |
| --- | ---: | --- |
| [Jornadas de compra](playwright/e2e/jornada.spec.ts) | 2 | Pedido no local com Pix e para levar com crédito. Confiro quantidades, valores, instruções ao cliente, chamadas REST, dados no PostgreSQL e limpeza do navegador. |
| [Regressões de interface](playwright/e2e/regressao.spec.ts) | 4 | Acesso à sacola, redirecionamento sem pedido e recuperação de falhas na criação do pedido e na escolha do pagamento. |
| [API de pedidos](playwright/e2e/orders-api.spec.ts) | 4 | Criação, consulta, pagamento, conclusão, cancelamento, restrição de exclusão pública e rejeição de três campos inválidos. |

### Duas jornadas que contam histórias diferentes

| Jornada | O que merece atenção | Evidências da exploração |
| --- | --- | --- |
| **CT001 · Para comer aqui** | Dois Big Mock e uma Coca-Crash somam **R$ 85,70**. Escolher Pix no totem mantém o pedido pendente até o pagamento no balcão. | [Relatório](docs/logs/relatorio-ct001.md) · [22 capturas](docs/evidencias/ct001) |
| **CT002 · Para levar** | Ao aumentar a porção de batatas de uma para duas, o total passa de **R$ 28,60 para R$ 39,50**. Confiro o crédito e a ausência da instrução exclusiva de consumo no local. | [Relatório](docs/logs/relatorio-ct002.md) · [27 capturas](docs/evidencias/ct002) |

Os relatórios preservam o comportamento observado antes das correções. Um exemplo é a sacola cortada na página de produto. Corrigi o posicionamento e descobri outra causa ao rodar o **CT013**. A página abria com a rolagem herdada do cardápio. Agora o teste verifica se a sacola está dentro da área visível **antes** de clicar. O próprio Playwright poderia rolar a página para alcançar o botão e esconder a falha.

## Como construí a automação

- **Interface e dados.** Separei as ações em [Page Objects](playwright/pages) e componentes reutilizáveis. As [fixtures](playwright/fixtures) entregam essas páginas aos testes. No carrinho, localizo cada item pelo nome acessível do produto. Assim, mudar a ordem das linhas não muda o alvo do clique.
- **Rede e banco.** Capturo o ID devolvido pelo [POST](playwright/support/supabase-api.ts), confiro qual pedido o PATCH alterou e consulto a mesma linha com [Kysely e pg](playwright/support/database.ts). Para os dados inválidos, verifico o código do PostgreSQL e qual restrição rejeitou o valor.
- **Isolamento.** Cada teste registra os pedidos que criou. A [rotina de limpeza](playwright/fixtures/orders.fixture.ts) usa o ID e o instante de criação, aguarda 15 segundos no fluxo normal e verifica a exclusão por SQL e pela API. Se o teste falhar antes dessa etapa, a fixture tenta limpar os registros pendentes.
- **IA e revisão.** Usei IA para levantar cenários e revisar a automação. Mantive os [prompts de desenho e refatoração](docs/promts), o [roteiro de exploração com MCP](docs/testcases/qa-engineer.promt.md) e as evidências para que seja possível comparar a hipótese inicial com o comportamento da aplicação.

## Integração contínua

O [GitHub Actions](.github/workflows/ci.yml) roda a cada push na `main`, nos pull requests destinados a ela e por acionamento manual. O job instala as versões do `yarn.lock`, verifica os tipos, executa o ESLint, inicia uma instância temporária do Supabase com as migrations do repositório, gera o build e executa a suíte no Chromium.

O CI não depende de credenciais do meu Supabase pessoal. O [histórico de execuções](https://github.com/DouglasAntoni0/mcbug/actions/workflows/ci.yml) inclui o artefato **playwright-report** por 14 dias. Em caso de falha, o relatório inclui o trace e, para testes de interface, a captura de tela.

## Como reproduzir

Uso **Node.js 24**, **Yarn Classic 1.22.22** e um banco exclusivo para testes. Para rodar o Supabase localmente, é preciso ter o Docker em execução.

```bash
git clone https://github.com/DouglasAntoni0/mcbug.git
cd mcbug
corepack enable
yarn install --frozen-lockfile
yarn playwright install chromium
yarn supabase start
yarn supabase status -o env
```

Copie os valores de `API_URL`, `ANON_KEY` e `DB_URL` para um arquivo `.env.local` na raiz, seguindo o exemplo abaixo. A URL da API é a base do projeto, sem `/rest/v1`.

```dotenv
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=<ANON_KEY>
DATABASE_URL=<DB_URL>
```

Use apenas a chave pública no frontend. Mantenha a conexão PostgreSQL sem o prefixo `VITE_`. O arquivo `.env.local` fica fora do Git.

```bash
yarn typecheck
yarn lint
yarn build
yarn test:e2e
yarn playwright show-report
```

A suíte abre seu próprio servidor em `127.0.0.1:4173`. Para acompanhar uma jornada no navegador, use `yarn test:e2e jornada.spec.ts --headed`. Para explorar o totem manualmente, execute `yarn dev` e acesse [localhost:3000](http://localhost:3000).

<details>
<summary>Usar um projeto de testes hospedado no Supabase</summary>

Aplique as [migrations](supabase/migrations) no seu ambiente de testes. Confira o projeto e o resultado da simulação antes do envio.

```bash
yarn supabase login
yarn supabase link --project-ref seu-project-ref
yarn supabase db push --dry-run
yarn supabase db push
yarn supabase migration list
```

No `.env.local`, use a URL e a chave publicável desse projeto. Para o PostgreSQL, use a conexão do Session Pooler em `DATABASE_URL` ou informe `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD`. Coloque a senha entre aspas simples se ela contiver caracteres especiais.

Para validar o certificado do servidor, baixe a [CA do Supabase](https://supabase.com/docs/guides/platform/ssl-enforcement) nas configurações do banco e salve em `supabase/prod-ca-2021.crt`. O arquivo é local e está no `.gitignore`.

</details>

## Curso e créditos

Desenvolvi este estudo a partir de [Testando o Totem do Méqui com Playwright e IA](https://www.udemy.com/course/testando-o-totem-do-mequi-com-playwright-e-ia/), de **Fernando Papito**, do **Projeto TestBeyond**. O curso aborda desenho de testes com IA, exploração com MCP, automação em TypeScript, Page Objects e validação no banco. Estendi o trabalho com testes diretos de API, simulação de falhas de rede e execução contínua no GitHub Actions.

A [aplicação-base McBugs](https://github.com/TBCodeBase/mcbugs) é de Fernando Papito e do Projeto TestBeyond. Consulte os [termos de uso](COPYRIGHT.md).

[Douglas Antonio Miranda Dias no GitHub](https://github.com/DouglasAntoni0) · [LinkedIn](https://www.linkedin.com/in/douglas-antonio-qa/)
