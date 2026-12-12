# McBugs | Portfólio de QA com Playwright e IA

Sou **Douglas Antonio Miranda Dias**, QA Engineer. Este repositório acompanha minha evolução em automação de testes usando um totem de autoatendimento como laboratório. Escolhi esse fluxo porque um pedido pode parecer correto na tela e ainda chegar ao banco com o total, a modalidade ou o status errado. Quero testar a jornada inteira, da primeira escolha no cardápio à confirmação do pedido.

**Projeto de estudo em andamento.** Vou acrescentar cenários, automações e evidências conforme avançar no curso.

## O que já validei

- **Ambiente próprio no Supabase.** Projeto vinculado pela CLI, com as duas migrations aplicadas e conferidas no histórico remoto.
- **Integração com o banco.** URL base corrigida no ambiente local e acesso à tabela `orders` validado pelo cliente JavaScript do Supabase, com resposta HTTP `200`.
- **Build da aplicação.** Compilação concluída com Vite. A base usa React, TypeScript e PostgreSQL via Supabase.

## Como vou conduzir os testes

Meu foco é transformar regras de negócio em verificações que outra pessoa consiga reproduzir. Em uma jornada de compra, quero conseguir explicar qual risco cada teste cobre, qual resultado é esperado e o que uma falha revela sobre o fluxo.

| Prioridade de teste | O que quero verificar |
| --- | --- |
| Carrinho e total | Se alterar quantidades ou remover itens recalcula o total corretamente. |
| Modalidade do pedido | Se a escolha entre consumir no local e levar acompanha o pedido até a confirmação. |
| Pagamento | Se Pix, débito e crédito registram o método escolhido e o status esperado. |
| Persistência | Se os itens, valores e status exibidos ao cliente correspondem ao pedido registrado. |

Vou usar **Playwright e TypeScript** para automatizar cenários de ponta a ponta. A IA vai me ajudar a levantar casos de borda e revisar alternativas de implementação. Cada cenário terá seu resultado revisado com base no comportamento da aplicação.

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

## Curso e créditos

Este estudo acompanha o curso **Testando o Totem do Méqui com Playwright e IA**, ministrado por **Fernando Papito**, do **Projeto TestBeyond**. [Curso na Udemy](https://www.udemy.com/course/testando-o-totem-do-mequi-com-playwright-e-ia/)

A aplicação-base McBugs é de **Fernando Papito e do Projeto TestBeyond**. Meu trabalho neste repositório é preparar o ambiente, definir a estratégia de testes e documentar a evolução da automação. [Repositório original](https://github.com/TBCodeBase/mcbugs) · [Termos de uso da aplicação-base](COPYRIGHT.md)

**Douglas Antonio Miranda Dias · QA Engineer**

[GitHub](https://github.com/DouglasAntoni0) · [LinkedIn](https://www.linkedin.com/in/douglas-antonio-qa/)
