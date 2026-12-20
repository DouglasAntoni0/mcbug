# Relatório de Execução Manual de Teste E2E — CT002

## 📌 Informações Gerais

- **Cenário Executado:** CT002 — Jornada Completa: Pedido "Para Levar"
- **Sistema:** McBugs — Totem de Autoatendimento (`http://localhost:3000/`)
- **Data da Execução:** 19/12/2026
- **Método de Execução:** Execução manual passo a passo via Playwright MCP (Chrome Headed) — *nenhum código de automação gerado*
- **Pedido Gerado no Banco:** `#5` (`public.orders`)
- **Erros no Console:** `0` erros (`4` avisos de *future flags* do React Router v6 → v7)

---

## 🎯 Status do Cenário

**Status Final:** ✅ **Passou** *(todos os 27 passos e critérios de aceite foram atendidos; foram registrados defeitos secundários de UI/CSS, risco de regra de negócio no método de pagamento provisório e oportunidades de melhoria de UX/acessibilidade abaixo).*

---

## ✅ Validação dos Critérios de Aceitação

| Critério de Aceitação | Resultado | Observação |
| :--- | :---: | :--- |
| Pedido criado no banco de dados com status `"pending"` e tipo `"takeaway"` | ✅ Passou | `POST /rest/v1/orders?select=*` retornou HTTP `201` com `status: "pending"` e `order_type: "takeaway"`. |
| Todos os dados do pedido salvos corretamente (itens, total, tipo, nome, método de pagamento) | ✅ Passou | Validado via `SELECT` direto na tabela `public.orders` para o pedido `#5` (`Maria Santos`, `takeaway`, `credit`, `pending`, `39.5`, JSON de itens correto). |
| Carrinho limpo após a criação do pedido | ✅ Passou | `mcbugs-cart-items` atualizado para `"[]"` imediatamente após a criação do pedido. |
| Página de confirmação **não** exibe mensagem sobre aguardar ser chamado | ✅ Passou | Confirmado via snapshot e verificação textual (`hasWaitingMessage: false`). |
| Fluxo completo executado sem interrupções ou erros | ✅ Passou | Nenhum erro de console ou falha de requisição ao longo dos 27 passos. |
| `localStorage` atualizado corretamente em cada etapa | ✅ Passou | `mcbugs-order-type`, `mcbugs-cart-items` e `mcbugs-current-order` refletiram o estado esperado; após reiniciar, `mcbugs-order-type` e `mcbugs-current-order` foram removidos e `mcbugs-cart-items` permaneceu `"[]"`. |
| Navegação entre categorias e ajuste de quantidades no carrinho funcionam corretamente | ✅ Passou | Abas `Fritas` e `Bebidas` filtraram exclusivamente suas categorias; incremento de `Batatas Full Stack` (`1` → `2`) no carrinho recalculou subtotal (`R$ 21,80`) e total (`R$ 39,50`). |

---

## 📋 Passos Executados

| Id | Ação | Status | Resumo do Resultado Obtido |
| :-: | :--- | :---: | :--- |
| 1 | Acessar a URL raiz do sistema (`/`) | ✅ Passou | Página carregada com `McBugs`, `Seja bem-vindo!`, opções `Para comer aqui` e `Para levar` e 3 imagens válidas. |
| 2 | Clicar no botão `"Para levar"` | ✅ Passou | `mcbugs-order-type = "takeaway"` salvo no `localStorage` e redirecionado para `/menu`. |
| 3 | Verificar a página do menu | ✅ Passou | Cabeçalho (`McBugs`, `O fast food favorito da comunidade de QAs 🐛`, `Aberto!`), 4 abas de categoria e produtos de `Lanches` com imagens carregadas. |
| 4 | Clicar na aba `"Fritas"` | ✅ Passou | Exibidos apenas os 3 produtos da categoria `Fritas`: `Batatas Full Stack`, `Batatas Refatoradas` e `Batatas Minificadas`. |
| 5 | Clicar em `"Batatas Full Stack"` | ✅ Passou | Redirecionado para `/product/batatas-fullstack`. |
| 6 | Verificar os detalhes do produto | ✅ Passou | Imagem, nome `Batatas Full Stack`, preço `R$ 10,90`, descrição e 2 ingredientes (`Batatas selecionadas`, `Sal`) exibidos corretamente. |
| 7 | Manter a quantidade em `1` | ✅ Passou | Quantidade permaneceu `1`, botão `-` desabilitado e CTA exibiu `Quero • R$ 10,90`. |
| 8 | Clicar no botão `"Quero • R$ 10,90"` | ✅ Passou | `batatas-fullstack` (qty `1`) salvo no `localStorage`; redirecionado para `/menu` com barra inferior `R$ 10,90 / 1 item`. |
| 9 | Clicar na aba `"Bebidas"` | ✅ Passou | Exibidos apenas os 3 produtos da categoria `Bebidas`: `Coca-Crash`, `Fanta Warning` e `Água Localhost`. |
| 10 | Clicar em `"Fanta Warning"` | ✅ Passou | Redirecionado para `/product/fanta-warning` com detalhes e imagem carregados (`R$ 5,90`, `Refrigerante de laranja 500ml`). |
| 11 | Aumentar a quantidade para `3` | ✅ Passou | Quantidade atualizada (`1` → `2` → `3`) e CTA recalculado para `Quero • R$ 17,70`. |
| 12 | Clicar no botão `"Quero • R$ 17,70"` | ✅ Passou | `fanta-warning` (qty `3`) adicionado ao `localStorage` e redirecionado para `/menu`. |
| 13 | Verificar a barra de carrinho | ✅ Passou | Barra inferior exibiu `Total dos pedidos`, `R$ 28,60`, `/ 4 itens` e botão `Ver pedido`. |
| 14 | Clicar no botão `"Ver pedido"` | ✅ Passou | Redirecionado para `/cart` (`Meu pedido`). |
| 15 | Verificar os itens no carrinho | ✅ Passou | Listados `Batatas Full Stack` (qty `1`, `R$ 10,90`) e `Fanta Warning` (qty `3`, `R$ 17,70`) com imagens carregadas. |
| 16 | Aumentar a quantidade de um item no carrinho | ✅ Passou | `Batatas Full Stack` incrementado para qty `2`, subtotal atualizado para `R$ 21,80` e total recalculado para `R$ 39,50`. |
| 17 | Verificar o total do pedido | ✅ Passou | `Total do pedido` exibiu `R$ 39,50` (`2 × 10,90 + 3 × 5,90 = 21,80 + 17,70`). |
| 18 | Clicar no botão `"Finalizar pedido"` | ✅ Passou | Drawer `Finalizar Pedido` aberto com campo `Seu nome` vazio (`""`), botões `Cancelar` e `Finalizar`. |
| 19 | Inserir o nome `"Maria Santos"` | ✅ Passou | Valor `"Maria Santos"` confirmado no campo `#name`. |
| 20 | Clicar no botão `"Finalizar"` | ✅ Passou | Estado `"enviando a cozinha...."` capturado via `MutationObserver`; `POST /rest/v1/orders?select=*` retornou HTTP `201` (duração: `1434ms`) criando pedido `#5` com `status: "pending"` e `order_type: "takeaway"`. |
| 21 | Verificar o redirecionamento | ✅ Passou | Redirecionado para `/payment`; `mcbugs-cart-items` esvaziado (`"[]"`) e `mcbugs-current-order` populado com o pedido `#5`. |
| 22 | Verificar a página de pagamento | ✅ Passou | Exibiu pedido `#5`, total `R$ 39,50` e as 3 opções (`PIX`, `Cartão de Débito`, `Cartão de Crédito`), além de `Cancelar Pedido`. |
| 23 | Clicar na opção `"Cartão de Crédito"` | ✅ Passou | `PATCH /rest/v1/orders?id=eq.5` enviou `{"payment_method":"credit"}` e retornou HTTP `204`; redirecionado para `/payment/credit/confirm`. |
| 24 | Verificar a página de confirmação | ✅ Passou | Exibiu pedido `#5`, total `R$ 39,50`, instruções de pagamento com `Cartão de Crédito` no balcão, cliente `Maria Santos`, tipo `Para levar`, forma de pagamento `Cartão de Crédito`, data `19/12/2026, 13:47` e itens (`2x Batatas Full Stack`, `3x Fanta Warning`). |
| 25 | Verificar que não há mensagem de aguardar | ✅ Passou | Nenhuma mensagem contendo *"aguarde ser chamado"* foi renderizada (`hasWaitingMessage: false`). |
| 26 | Verificar o pedido no banco de dados | ✅ Passou | Registro `#5` consultado diretamente no Supabase com todos os campos conforme especificado. |
| 27 | Clicar no botão `"Fazer Novo Pedido"` | ✅ Passou | Redirecionado para `/`; `mcbugs-order-type` e `mcbugs-current-order` removidos (`null`) e `mcbugs-cart-items` igual a `"[]"`. |

---

## 🔍 Evidências Detalhadas e Screenshots

### Passo 1 — Acessar a URL raiz (`/`)
- URL: `http://localhost:3000/`
- Títulos exibidos: `McBugs` e `Seja bem-vindo!`
- Opções visíveis: `Para comer aqui` e `Para levar`
- Imagens carregadas (`complete: true`, `naturalWidth: 150`): `/images/logo.svg`, `/images/dine_in.svg`, `/images/takeaway.svg`
- Baseline de `localStorage` após `clear()` + recarregamento: `{"mcbugs-cart-items": "[]"}`.

![Passo 1 - Página inicial](../evidencias/ct002/passo-01-pagina-inicial.png)

### Passo 2 — Clicar no botão "Para levar"
- Redirecionado para: `http://localhost:3000/menu`
- `localStorage`: `{"mcbugs-cart-items": "[]", "mcbugs-order-type": "takeaway"}`

![Passo 2 - Seleção Para levar](../evidencias/ct002/passo-02-selecao-para-levar.png)

### Passo 3 — Verificar a página do menu
- Informações exibidas: `McBugs`, `O fast food favorito da comunidade de QAs 🐛`, `Aberto!`
- Categorias visíveis: `🍔 Lanches`, `🍟 Fritas`, `🥤 Bebidas`, `🍦 Sobremesas`
- Todas as 6 imagens (hero, logo e 4 lanches) carregadas com `complete: true` e `naturalWidth > 0`.

![Passo 3 - Página do menu](../evidencias/ct002/passo-03-pagina-menu.png)

### Passo 4 — Clicar na aba "Fritas"
- Produtos exibidos exclusivamente: `Batatas Full Stack` (`R$ 10,90`), `Batatas Refatoradas` (`R$ 9,90`), `Batatas Minificadas` (`R$ 5,90`).
- Todas as 5 imagens carregadas com `complete: true` e `naturalWidth > 0`.

![Passo 4 - Aba Fritas](../evidencias/ct002/passo-04-aba-fritas.png)

### Passo 5 — Clicar em "Batatas Full Stack"
- Redirecionado para: `http://localhost:3000/product/batatas-fullstack`

![Passo 5 - Redirecionamento para Batatas Full Stack](../evidencias/ct002/passo-05-redirecionamento-batatas-fullstack.png)

### Passo 6 — Verificar os detalhes do produto Batatas Full Stack
- Nome: `Batatas Full Stack` | Preço: `R$ 10,90`
- Descrição (`Sobre`): *"Uma porção gigante de batatas fritas crocantes, perfeitas para compartilhar ou devorar sozinho!"*
- Ingredientes (2): `Batatas selecionadas`, `Sal`
- Imagens carregadas: `/images/cardapio/fritas-fullstack.png` (`500×500`) e `/images/logo.svg` (`150×150`).

![Passo 6 - Detalhes de Batatas Full Stack](../evidencias/ct002/passo-06-detalhes-batatas-fullstack.png)

### Passo 7 — Manter a quantidade em 1
- Quantidade confirmada em `1` (botão `-` desabilitado)
- CTA exibiu: `Quero • R$ 10,90`

![Passo 7 - Quantidade 1 para Batatas Full Stack](../evidencias/ct002/passo-07-quantidade-1-batatas-fullstack.png)

### Passo 8 — Clicar no botão "Quero • R$ 10,90"
- Redirecionado para: `http://localhost:3000/menu` *(aba retornou para `Lanches`)*
- Barra inferior exibiu: `Total dos pedidos`, `R$ 10,90 / 1 item` e `Ver pedido`.
- `localStorage['mcbugs-cart-items']`: `batatas-fullstack` (`price: 10.9`, `quantity: 1`).

![Passo 8 - Batatas Full Stack adicionado ao carrinho](../evidencias/ct002/passo-08-adicionado-batatas-fullstack.png)

### Passo 9 — Clicar na aba "Bebidas"
- Produtos exibidos exclusivamente: `Coca-Crash` (`R$ 5,90`), `Fanta Warning` (`R$ 5,90`), `Água Localhost` (`R$ 2,90`).
- Todas as 5 imagens carregadas com `complete: true` e `naturalWidth > 0`.

![Passo 9 - Aba Bebidas](../evidencias/ct002/passo-09-aba-bebidas.png)

### Passo 10 — Clicar em "Fanta Warning"
- Redirecionado para: `http://localhost:3000/product/fanta-warning`
- Exibição: imagem carregada (`500×500`), nome `Fanta Warning`, preço `R$ 5,90`, descrição, ingrediente `Refrigerante de laranja 500ml`.
- **Reprodução de bug visual (CSS):** botão da sacola com badge `1` novamente cortado/fora da área visível devido às classes conflitantes `absolute top-4 right-4 relative` em `ProductDetail.tsx:58` (`bagRect: top 400, bottom 448, left -16` vs. `imgHeight: 384`).

![Passo 10 - Detalhes de Fanta Warning](../evidencias/ct002/passo-10-detalhes-fanta-warning.png)

### Passo 11 — Aumentar a quantidade para 3
- Incrementado `1` → `2` (`Quero • R$ 11,80`) → `3` (`Quero • R$ 17,70`).
- Botão `-` habilitado.

![Passo 11 - Quantidade 3 para Fanta Warning](../evidencias/ct002/passo-11-quantidade-3-fanta-warning.png)

### Passo 12 — Clicar no botão "Quero • R$ 17,70"
- Redirecionado para: `http://localhost:3000/menu` *(aba retornou para `Lanches`)*
- `localStorage['mcbugs-cart-items']`: `batatas-fullstack` (qty `1`, `10.9`) e `fanta-warning` (qty `3`, `5.9`).

![Passo 12 - Fanta Warning adicionado ao carrinho](../evidencias/ct002/passo-12-adicionado-fanta-warning.png)

### Passo 13 — Verificar a barra de carrinho
- Barra inferior exibiu: `Total dos pedidos`, `R$ 28,60`, `/ 4 itens` e botão `Ver pedido`.

![Passo 13 - Barra de carrinho com 4 itens](../evidencias/ct002/passo-13-barra-carrinho-4-itens.png)

### Passo 14 — Clicar no botão "Ver pedido"
- Redirecionado para: `http://localhost:3000/cart` (`Meu pedido`).

![Passo 14 - Redirecionamento para o carrinho](../evidencias/ct002/passo-14-redirecionamento-carrinho.png)

### Passo 15 — Verificar os itens no carrinho
- `Batatas Full Stack`: `R$ 10,90`, quantidade `1` (botão `-` desabilitado), imagem carregada (`500×500`).
- `Fanta Warning`: `R$ 17,70`, quantidade `3` (botão `-` habilitado), imagem carregada (`500×500`).
- `Total do pedido`: `R$ 28,60`.

![Passo 15 - Itens no carrinho](../evidencias/ct002/passo-15-itens-carrinho.png)

### Passo 16 — Aumentar a quantidade de um item no carrinho
- Clicado `+` em `Batatas Full Stack`: quantidade atualizada `1` → `2`, botão `-` habilitado, subtotal `R$ 21,80`.
- `Total do pedido` recalculado automaticamente para `R$ 39,50`.
- `localStorage['mcbugs-cart-items']` atualizado com `batatas-fullstack` (`quantity: 2`).

![Passo 16 - Aumento de quantidade no carrinho](../evidencias/ct002/passo-16-aumento-quantidade-carrinho.png)

### Passo 17 — Verificar o total do pedido
- `Total do pedido`: `R$ 39,50` (`2 × 10,90 + 3 × 5,90 = 21,80 + 17,70`).
- Botões `Finalizar pedido` e `Continuar comprando` visíveis.

![Passo 17 - Total do pedido](../evidencias/ct002/passo-17-total-pedido.png)

### Passo 18 — Clicar no botão "Finalizar pedido"
- Drawer `Finalizar Pedido` aberto com campo `Seu nome` vazio (`""`), botões `Cancelar` e `Finalizar`.

![Passo 18 - Drawer Finalizar Pedido](../evidencias/ct002/passo-18-drawer-finalizar-pedido.png)

### Passo 19 — Inserir o nome "Maria Santos"
- Valor preenchido e confirmado no campo `#name`: `"Maria Santos"`.

![Passo 19 - Nome Maria Santos preenchido](../evidencias/ct002/passo-19-nome-maria-santos.png)

### Passo 20 — Clicar no botão "Finalizar"
- Estado transitório capturado via `MutationObserver`:
  - `enviando a cozinha....`
  - `Aguarde enquanto preparamos o seu pagamento.`
- Requisição de rede observada: `POST /rest/v1/orders?select=*` → HTTP **`201`** (duração: **`1434ms`**)
- Payload enviado:
  ```json
  {
    "customer_name": "Maria Santos",
    "order_type": "takeaway",
    "payment_method": "pix",
    "total": 39.5,
    "items": [
      { "productId": "batatas-fullstack", "name": "Batatas Full Stack", "price": 10.9, "quantity": 2 },
      { "productId": "fanta-warning", "name": "Fanta Warning", "price": 5.9, "quantity": 3 }
    ],
    "status": "pending"
  }
  ```

![Passo 20 - Finalização e criação do pedido](../evidencias/ct002/passo-20-finalizar-criacao-pedido.png)

### Passo 21 — Verificar o redirecionamento
- Redirecionado para: `http://localhost:3000/payment`
- `localStorage` após criação:
  - `mcbugs-cart-items`: `"[]"` (carrinho vazio)
  - `mcbugs-order-type`: `"takeaway"`
  - `mcbugs-current-order`: objeto do pedido `#5` (`customerName: "Maria Santos"`, `orderType: "takeaway"`, `paymentMethod: "pix"` [provisório], `status: "pending"`, `total: 39.5`).

![Passo 21 - Redirecionamento para pagamento](../evidencias/ct002/passo-21-redirecionamento-pagamento.png)

### Passo 22 — Verificar a página de pagamento
- Pedido `#5` e total `R$ 39,50` exibidos corretamente.
- Três formas de pagamento disponíveis: `PIX`, `Cartão de Débito`, `Cartão de Crédito`.
- Botão `Cancelar Pedido` visível.

![Passo 22 - Página de pagamento](../evidencias/ct002/passo-22-pagina-pagamento.png)

### Passo 23 — Clicar na opção "Cartão de Crédito"
- Requisição de rede observada: `PATCH /rest/v1/orders?id=eq.5` → HTTP **`204`**
- Payload enviado: `{"payment_method":"credit"}`
- `localStorage['mcbugs-current-order'].paymentMethod`: `"credit"`
- Redirecionado para: `http://localhost:3000/payment/credit/confirm`

![Passo 23 - Seleção de Cartão de Crédito](../evidencias/ct002/passo-23-selecao-cartao-credito.png)

### Passo 24 — Verificar a página de confirmação
- Cabeçalho: `Cartão de Crédito`
- Card do pedido: `#5` | Total do pedido: `R$ 39,50`
- Instruções: `Pagamento no Balcão` — *"Dirija-se ao balcão para efetuar o pagamento com Cartão de Crédito"*
- Detalhes do pedido:
  - Cliente: `Maria Santos`
  - Tipo: `Para levar`
  - Forma de pagamento: `Cartão de Crédito`
  - Data: `19/12/2026, 13:47`
- Itens: `2x Batatas Full Stack` (`R$ 21,80`) e `3x Fanta Warning` (`R$ 17,70`)
- Botão `Fazer Novo Pedido` visível.

![Passo 24 - Página de confirmação](../evidencias/ct002/passo-24-pagina-confirmacao.png)

### Passo 25 — Verificar que não há mensagem de aguardar
- Verificação textual no DOM: `hasWaitingMessage: false` (não contém *"aguarde ser chamado"*).
- Comportamento correto para pedidos `"takeaway"`.

![Passo 25 - Ausência de mensagem de aguardar](../evidencias/ct002/passo-25-ausencia-mensagem-aguardar.png)

### Passo 26 — Verificar o pedido no banco de dados
Consulta executada via cliente Supabase da aplicação (`public.orders`, `id = 5`):

```json
{
  "id": 5,
  "customer_name": "Maria Santos",
  "order_type": "takeaway",
  "payment_method": "credit",
  "status": "pending",
  "total": 39.5,
  "items": [
    {
      "name": "Batatas Full Stack",
      "price": 10.9,
      "quantity": 2,
      "productId": "batatas-fullstack"
    },
    {
      "name": "Fanta Warning",
      "price": 5.9,
      "quantity": 3,
      "productId": "fanta-warning"
    }
  ],
  "created_at": "2026-12-19T16:47:23.801368+00:00",
  "updated_at": "2026-12-19T16:47:33.267878+00:00"
}
```
- Todos os campos conferidos: `customer_name`, `order_type`, `payment_method`, `status`, `total`, `items` e atualização automática de `updated_at` via trigger após o `PATCH`.

![Passo 26 - Verificação no banco de dados](../evidencias/ct002/passo-26-verificacao-banco-dados.png)

### Passo 27 — Clicar no botão "Fazer Novo Pedido"
- Redirecionado para: `http://localhost:3000/` (opções `Para comer aqui` e `Para levar` visíveis).
- `localStorage` após reset:
  - `mcbugs-order-type`: `null` (removido)
  - `mcbugs-current-order`: `null` (removido)
  - `mcbugs-cart-items`: `"[]"` (chave mantida vazia)

![Passo 27 - Novo pedido e retorno à página inicial](../evidencias/ct002/passo-27-novo-pedido-pagina-inicial.png)

---

## ⚠️ Problemas Encontrados

1. **[Regra de Negócio / Dados — Média] `payment_method: "pix"` gravado provisoriamente antes da seleção do cliente (`Cart.tsx:20`)**
   - Este achado é **especialmente crítico no CT002**, pois o cliente pretende pagar com **Cartão de Crédito**, mas o pedido `#5` é inicialmente gravado no Supabase e no `localStorage` como `payment_method: "pix"` (Passo 20). Se o usuário abandonar a tela `/payment` ou houver falha de rede no `PATCH`, o pedido fica registrado incorretamente como `pix` no banco de dados.
2. **[UI/CSS — Média] Ícone da sacola com contador ocultado/cortado na página de detalhes do produto (`ProductDetail.tsx:58`)**
   - Reproduzido novamente no Passo 10 (`/product/fanta-warning`): o botão da sacola com badge `1` usa `className="absolute top-4 right-4 relative"`. A classe `relative` sobrescreve `absolute`, posicionando o botão fora do container `overflow-hidden` (`top: 400`, `bottom: 448`, `left: -16`, enquanto a imagem tem `height: 384`).
3. **[Estado / `localStorage` — Baixa] Chave `mcbugs-cart-items` permanece gravada como `"[]"` após `resetOrder`**
   - O `useEffect` de persistência em `CartContext.tsx` regrava `mcbugs-cart-items: "[]"` imediatamente após `localStorage.removeItem(CART_ITEMS_KEY)`.
4. **[Acessibilidade — Baixa] Nomes acessíveis duplicados ou ausentes em botões**
   - Na tela inicial (`/`), os botões anunciam nome duplicado (`"Para comer aqui Para comer aqui"` e `"Para levar Para levar"`).
   - Botões de ícone (voltar, `-`, `+` e remover item no carrinho) não possuem `aria-label`.
5. **[Higiene de Código — Informativo] Estado inicial morto em `CheckoutDrawer.tsx:21`**
   - Permanece `useState('Fernando')`, sobrescrito por `setName('')` no `useEffect` enquanto o drawer está fechado na montagem.

---

## 💡 Sugestões de Melhoria

1. **Gravar `payment_method: null` na criação do pedido:** a schema do banco já permite `NULL`, evitando registros falsos como `pix` caso o fluxo seja interrompido antes da seleção de pagamento.
2. **Corrigir o posicionamento do botão da sacola em `ProductDetail.tsx`:** remover a classe conflitante `relative` (ou envolver o botão em um container `absolute top-4 right-4`) para tornar o atalho do carrinho visível.
3. **Preservar a categoria ativa no `/menu`:** após adicionar itens de `Fritas` (Passo 8) e `Bebidas` (Passo 12), o menu retorna para `Lanches`. Manter a categoria selecionada melhora a fluidez do pedido.
4. **Adicionar `aria-label` nos botões de ícone e `alt=""` nas imagens decorativas dos botões da home.**
5. **Habilitar *future flags* do React Router v7** para eliminar os 4 avisos de console.
6. **Observação sobre latência:** no CT002 o `POST /rest/v1/orders` levou `1434ms` (bem abaixo dos `5615ms` do CT001), sugerindo que o tempo elevado do primeiro teste foi provavelmente *cold start* / aquecimento inicial da conexão com o Supabase.
