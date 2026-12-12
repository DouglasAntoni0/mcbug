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

## Curso e créditos

Este estudo acompanha o curso **Testando o Totem do Méqui com Playwright e IA**, ministrado por **Fernando Papito**, do **Projeto TestBeyond**. [Curso na Udemy](https://www.udemy.com/course/testando-o-totem-do-mequi-com-playwright-e-ia/)

A aplicação-base McBugs é de **Fernando Papito e do Projeto TestBeyond**. O conteúdo deste portfólio reúne meu acompanhamento e as práticas desenvolvidas ao longo do estudo. [Repositório original](https://github.com/TBCodeBase/mcbugs) · [Termos de uso da aplicação-base](https://github.com/TBCodeBase/mcbugs/blob/main/COPYRIGHT.md)

**Douglas Antonio Miranda Dias · QA Engineer**  
[GitHub](https://github.com/DouglasAntoni0) · [LinkedIn](https://www.linkedin.com/in/douglas-antonio-qa/)
