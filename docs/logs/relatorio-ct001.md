# Relatório de Execução Manual de Teste E2E — CT001

## 📌 Informações Gerais

- **Cenário Executado:** CT001 — Jornada Completa: Pedido "Para Comer Aqui"
- **Sistema:** McBugs — Totem de Autoatendimento (`http://localhost:3000/`)
- **Data da Execução:** 19/12/2026
- **Método de Execução:** Execução manual passo a passo via Playwright MCP (Chrome Headed) — *nenhum código de automação gerado*
- **Pedido Gerado no Banco:** `#4` (`public.orders`)
- **Erros no Console:** `0` erros (`4` avisos de *future flags* do React Router v6 → v7)

---

## 🎯 Status do Cenário

**Status Final:** ✅ **Passou** *(todos os 22 passos e critérios de aceite foram atendidos; foram registrados defeitos secundários de UI/CSS, comportamento técnico e oportunidades de melhoria de UX/acessibilidade abaixo).*

---

## ✅ Validação dos Critérios de Aceitação

| Critério de Aceitação | Resultado | Observação |
| :--- | :---: | :--- |
| Pedido criado no banco de dados com status `"pending"` e tipo `"dine-in"` | ✅ Passou | `POST /rest/v1/orders?select=*` retornou HTTP `201` com `status: "pending"` e `order_type: "dine-in"`. |
| Todos os dados do pedido salvos corretamente (itens, total, tipo, nome, método de pagamento) | ✅ Passou | Validado via `SELECT` direto na tabela `public.orders` para o pedido `#4` (`João Silva`, `dine-in`, `pix`, `pending`, `85.7`, JSON de itens correto). |
| Carrinho limpo após a criação do pedido | ✅ Passou | `mcbugs-cart-items` atualizado para `"[]"` imediatamente após a criação do pedido. |
| Página de confirmação exibe mensagem específica para `"dine-in"` sobre aguardar ser chamado | ✅ Passou | Exibiu: *"Após o pagamento, aguarde ser chamado pelo número do seu pedido."* |
| Fluxo completo executado sem interrupções ou erros | ✅ Passou | Nenhum erro de console ou falha de requisição ao longo dos 22 passos. |
| `localStorage` atualizado corretamente em cada etapa | ✅ Passou | `mcbugs-order-type`, `mcbugs-cart-items` e `mcbugs-current-order` refletiram o estado esperado em cada etapa; ao reiniciar, `mcbugs-order-type` e `mcbugs-current-order` foram removidos e `mcbugs-cart-items` permaneceu `"[]"`. |

---

## 📋 Passos Executados

| Id | Ação | Status | Resumo do Resultado Obtido |
| :-: | :--- | :---: | :--- |
| 1 | Acessar a URL raiz do sistema (`/`) | ✅ Passou | Página carregada com `McBugs`, `Seja bem-vindo!`, botões `Para comer aqui` e `Para levar` e 3 imagens válidas. |
| 2 | Clicar no botão `"Para comer aqui"` | ✅ Passou | `mcbugs-order-type = "dine-in"` salvo no `localStorage` e redirecionado para `/menu`. |
| 3 | Verificar a página do menu | ✅ Passou | Cabeçalho exibido (`McBugs`, `O fast food favorito da comunidade de QAs 🐛`, `Aberto!`), 4 abas de categoria e 4 lanches com imagens carregadas. |
| 4 | Clicar em um produto (`Big Mock`) | ✅ Passou | Redirecionado para `/product/big-mock`. |
| 5 | Verificar os detalhes do produto | ✅ Passou | Imagem, nome `Big Mock`, preço `R$ 39,90`, quantidade inicial `1`, seção `Sobre` e 6 ingredientes exibidos corretamente. |
| 6 | Aumentar a quantidade para `2` | ✅ Passou | Quantidade atualizada para `2`, botão `-` habilitado e botão de ação recalculado para `Quero • R$ 79,80`. |
| 7 | Clicar no botão `"Quero • R$ 79,80"` | ✅ Passou | `big-mock` (qty `2`) gravado no `localStorage` e redirecionado para `/menu`. |
| 8 | Verificar a barra de carrinho | ✅ Passou | Barra inferior exibiu `Total dos pedidos`, `R$ 79,80`, `/ 2 itens` e botão `Ver pedido`. |
| 9 | Clicar em outro produto (`Coca-Crash`) | ✅ Passou | Após selecionar a aba `Bebidas`, clique em `Coca-Crash` redirecionou para `/product/coca-crash` (`R$ 5,90`, imagem e ingredientes carregados). |
| 10 | Clicar no botão `"Quero • R$ 5,90"` | ✅ Passou | `coca-crash` (qty `1`) adicionado; barra atualizada para `R$ 85,70 / 3 itens` e redirecionado para `/menu`. |
| 11 | Clicar no botão `"Ver pedido"` | ✅ Passou | Redirecionado para `/cart` (`Meu pedido`). |
| 12 | Verificar os itens no carrinho | ✅ Passou | Listados `Big Mock` (qty `2`, `R$ 79,80`) e `Coca-Crash` (qty `1`, `R$ 5,90`) com imagens carregadas. |
| 13 | Verificar o total do pedido | ✅ Passou | `Total do pedido` exibiu `R$ 85,70` (`2 × 39,90 + 1 × 5,90`). |
| 14 | Clicar no botão `"Finalizar pedido"` | ✅ Passou | Drawer `Finalizar Pedido` aberto com campo `Seu nome` vazio (`""`), botões `Cancelar` e `Finalizar`. |
| 15 | Inserir o nome `"João Silva"` | ✅ Passou | Valor `"João Silva"` confirmado no campo `#name`. |
| 16 | Clicar no botão `"Finalizar"` | ✅ Passou | Estado `"enviando a cozinha...."` capturado via `MutationObserver`; `POST /rest/v1/orders?select=*` retornou HTTP `201` (duração: `5615ms`) criando pedido `#4` com `status: "pending"` e `order_type: "dine-in"`. |
| 17 | Verificar o redirecionamento | ✅ Passou | Redirecionado para `/payment`; `mcbugs-cart-items` esvaziado (`"[]"`) e `mcbugs-current-order` populado com o pedido `#4`. |
| 18 | Verificar a página de pagamento | ✅ Passou | Exibiu pedido `#4`, total `R$ 85,70` e as 3 opções (`PIX`, `Cartão de Débito`, `Cartão de Crédito`), além de `Cancelar Pedido`. |
| 19 | Clicar na opção `"PIX"` | ✅ Passou | `PATCH /rest/v1/orders?id=eq.4` enviou `{"payment_method":"pix"}` e retornou HTTP `204`; redirecionado para `/payment/pix/confirm`. |
| 20 | Verificar a página de confirmação | ✅ Passou | Exibiu pedido `#4`, total `R$ 85,70`, instruções de pagamento PIX no balcão, cliente `João Silva`, tipo `Comer no local`, forma de pagamento `PIX`, data `19/12/2026, 13:39`, itens (`2x Big Mock`, `1x Coca-Crash`) e mensagem de aguardar ser chamado. |
| 21 | Verificar o pedido no banco de dados | ✅ Passou | Registro `#4` consultado diretamente no Supabase com todos os campos conforme especificado. |
| 22 | Clicar no botão `"Fazer Novo Pedido"` | ✅ Passou | Redirecionado para `/`; `mcbugs-order-type` e `mcbugs-current-order` removidos (`null`) e `mcbugs-cart-items` igual a `"[]"`. |

---

## 🔍 Evidências Detalhadas e Screenshots

### Passo 1 — Acessar a URL raiz (`/`)
- URL: `http://localhost:3000/`
- Títulos exibidos: `McBugs` e `Seja bem-vindo!`
- Opções visíveis: `Para comer aqui` e `Para levar`
- Imagens carregadas (`complete: true`, `naturalWidth: 150`): `/images/logo.svg`, `/images/dine_in.svg`, `/images/takeaway.svg`
- Baseline de `localStorage` após `clear()` + recarregamento: `{"mcbugs-cart-items": "[]"}` (inicializado pelo `useEffect` do `CartProvider`).

![Passo 1 - Página inicial](../evidencias/ct001/passo-01-pagina-inicial.png)

### Passo 2 — Clicar no botão "Para comer aqui"
- Redirecionado para: `http://localhost:3000/menu`
- `localStorage`: `{"mcbugs-cart-items": "[]", "mcbugs-order-type": "dine-in"}`

![Passo 2 - Seleção Para comer aqui](../evidencias/ct001/passo-02-selecao-para-comer-aqui.png)

### Passo 3 — Verificar a página do menu
- Informações exibidas: `McBugs`, `O fast food favorito da comunidade de QAs 🐛`, `Aberto!`
- Categorias visíveis: `🍔 Lanches`, `🍟 Fritas`, `🥤 Bebidas`, `🍦 Sobremesas`
- Produtos da aba padrão (`Lanches`): `Big Mock` (`R$ 39,90`), `Duplo Deploy` (`R$ 41,50`), `McMerge` (`R$ 39,90`), `McNífico Flaky` (`R$ 36,20`)
- Todas as 6 imagens carregadas com `complete: true` e `naturalWidth > 0`.

![Passo 3 - Página do menu](../evidencias/ct001/passo-03-pagina-menu.png)

### Passo 4 — Clicar no produto Big Mock
- Redirecionado para: `http://localhost:3000/product/big-mock`

![Passo 4 - Redirecionamento para Big Mock](../evidencias/ct001/passo-04-redirecionamento-big-mock.png)

### Passo 5 — Verificar os detalhes do produto Big Mock
- Nome: `Big Mock` | Preço: `R$ 39,90` | Quantidade inicial: `1` (botão `-` desabilitado)
- Descrição (`Sobre`): *"Quatro camadas de pão, dois hambúrgueres de carne bovina, alface, queijo derretido, molho especial, cebola e pão com gergelim."*
- Ingredientes (6): `Pão com gergelim`, `Hambúrguer bovino (2x)`, `Alface`, `Queijo cheddar`, `Molho especial`, `Cebola`
- CTA inicial: `Quero • R$ 39,90` | Imagens carregadas (`naturalWidth: 500` e `150`).

![Passo 5 - Detalhes do Big Mock](../evidencias/ct001/passo-05-detalhes-big-mock.png)

### Passo 6 — Aumentar a quantidade para 2
- Quantidade atualizada de `1` → `2`
- Botão `-` habilitado
- CTA recalculado para: `Quero • R$ 79,80`

![Passo 6 - Quantidade 2 para Big Mock](../evidencias/ct001/passo-06-quantidade-2-big-mock.png)

### Passo 7 — Clicar no botão "Quero • R$ 79,80"
- Redirecionado para: `http://localhost:3000/menu`
- `localStorage['mcbugs-cart-items']`: contém `big-mock` (`price: 39.9`, `quantity: 2`)
- `localStorage['mcbugs-order-type']`: `"dine-in"`

![Passo 7 - Big Mock adicionado ao carrinho](../evidencias/ct001/passo-07-adicionado-big-mock.png)

### Passo 8 — Verificar a barra de carrinho
- Exibição na barra inferior fixa: `Total dos pedidos`, `R$ 79,80`, `/ 2 itens` e botão `Ver pedido`.

![Passo 8 - Barra de carrinho](../evidencias/ct001/passo-08-barra-carrinho.png)

### Passo 9 — Clicar em outro produto (Coca-Crash)
- Selecionada a aba `🥤 Bebidas` (listou `Coca-Crash`, `Fanta Warning`, `Água Localhost`).
- Clicado em `Coca-Crash` → redirecionado para `http://localhost:3000/product/coca-crash`
- Exibição: imagem carregada (`500×500`), nome `Coca-Crash`, preço `R$ 5,90`, descrição, ingrediente `Refrigerante de cola 500ml` e botão `Quero • R$ 5,90`.
- **Observação de bug visual (CSS):** o botão da sacola com badge `2` está posicionado fora da área visível devido às classes conflitantes `absolute top-4 right-4 relative` em `ProductDetail.tsx:58` (`bagRect.top = 400`, `bottom = 448`, `left = -16`, fora do container de `384px` com `overflow-hidden`).

![Passo 9 - Detalhes do Coca-Crash](../evidencias/ct001/passo-09-detalhes-coca-crash.png)

### Passo 10 — Clicar no botão "Quero • R$ 5,90"
- Redirecionado para: `http://localhost:3000/menu` (aba retornou para `Lanches`)
- Barra inferior atualizada: `R$ 85,70 / 3 itens`
- `localStorage['mcbugs-cart-items']`: `big-mock` (qty `2`, `39.9`) e `coca-crash` (qty `1`, `5.9`).

![Passo 10 - Coca-Crash adicionado ao carrinho](../evidencias/ct001/passo-10-adicionado-coca-crash.png)

### Passo 11 — Clicar no botão "Ver pedido"
- Redirecionado para: `http://localhost:3000/cart` (`Meu pedido`).

![Passo 11 - Redirecionamento para o carrinho](../evidencias/ct001/passo-11-redirecionamento-carrinho.png)

### Passo 12 — Verificar os itens no carrinho
- `Big Mock`: `R$ 79,80`, quantidade `2`, botão `-` habilitado, imagem carregada (`500×500`)
- `Coca-Crash`: `R$ 5,90`, quantidade `1`, botão `-` desabilitado, imagem carregada (`500×500`)

![Passo 12 - Itens no carrinho](../evidencias/ct001/passo-12-itens-carrinho.png)

### Passo 13 — Verificar o total do pedido
- `Total do pedido`: `R$ 85,70` (`2 × 39,90 + 1 × 5,90 = 85,70`)
- Botões `Finalizar pedido` e `Continuar comprando` visíveis.

![Passo 13 - Total do pedido](../evidencias/ct001/passo-13-total-pedido.png)

### Passo 14 — Clicar no botão "Finalizar pedido"
- Drawer `Finalizar Pedido` aberto com subtítulo *"Insira suas informações abaixo para finalizar o seu pedido."*
- Campo `Seu nome` (`#name`) abriu vazio em runtime (`value: ""`), com placeholder `Digite seu nome`.
- Botões `Cancelar` e `Finalizar` visíveis.

![Passo 14 - Drawer Finalizar Pedido](../evidencias/ct001/passo-14-drawer-finalizar-pedido.png)

### Passo 15 — Inserir o nome "João Silva"
- Valor preenchido e confirmado no input `#name`: `"João Silva"`.

![Passo 15 - Nome João Silva preenchido](../evidencias/ct001/passo-15-nome-joao-silva.png)

### Passo 16 — Clicar no botão "Finalizar"
- Estado transitório capturado via `MutationObserver`:
  - `enviando a cozinha....`
  - `Aguarde enquanto preparamos o seu pagamento.`
- Requisição de rede observada: `POST /rest/v1/orders?select=*` → HTTP **`201`** (duração: **`5615ms`**)
- Payload enviado:
  ```json
  {
    "customer_name": "João Silva",
    "order_type": "dine-in",
    "payment_method": "pix",
    "total": 85.7,
    "items": [
      { "productId": "big-mock", "name": "Big Mock", "price": 39.9, "quantity": 2 },
      { "productId": "coca-crash", "name": "Coca-Crash", "price": 5.9, "quantity": 1 }
    ],
    "status": "pending"
  }
  ```

![Passo 16 - Finalização e criação do pedido](../evidencias/ct001/passo-16-finalizar-criacao-pedido.png)

### Passo 17 — Verificar o redirecionamento
- Redirecionado para: `http://localhost:3000/payment`
- `localStorage` após criação:
  - `mcbugs-cart-items`: `"[]"` (carrinho vazio)
  - `mcbugs-order-type`: `"dine-in"`
  - `mcbugs-current-order`: objeto do pedido `#4` (`customerName: "João Silva"`, `orderType: "dine-in"`, `paymentMethod: "pix"`, `status: "pending"`, `total: 85.7`)

![Passo 17 - Redirecionamento para pagamento](../evidencias/ct001/passo-17-redirecionamento-pagamento.png)

### Passo 18 — Verificar a página de pagamento
- Pedido `#4` e total `R$ 85,70` exibidos corretamente.
- Três formas de pagamento disponíveis: `PIX`, `Cartão de Débito`, `Cartão de Crédito`.
- Botão `Cancelar Pedido` visível.

![Passo 18 - Página de pagamento](../evidencias/ct001/passo-18-pagina-pagamento.png)

### Passo 19 — Clicar na opção "PIX"
- Requisição de rede observada: `PATCH /rest/v1/orders?id=eq.4` → HTTP **`204`**
- Payload enviado: `{"payment_method":"pix"}`
- `localStorage['mcbugs-current-order'].paymentMethod`: `"pix"`
- Redirecionado para: `http://localhost:3000/payment/pix/confirm`

![Passo 19 - Seleção da opção PIX](../evidencias/ct001/passo-19-selecao-pix.png)

### Passo 20 — Verificar a página de confirmação
- Cabeçalho: `PIX`
- Card de pedido: `#4` | Total do pedido: `R$ 85,70`
- Instruções: `Pagamento no Balcão` — *"Dirija-se ao balcão para efetuar o pagamento com PIX"*
- Detalhes do pedido:
  - Cliente: `João Silva`
  - Tipo: `Comer no local`
  - Forma de pagamento: `PIX`
  - Data: `19/12/2026, 13:39`
- Itens: `2x Big Mock` (`R$ 79,80`) e `1x Coca-Crash` (`R$ 5,90`)
- Mensagem específica `dine-in`: *"Após o pagamento, aguarde ser chamado pelo número do seu pedido."*
- Botão `Fazer Novo Pedido` visível.

![Passo 20 - Página de confirmação](../evidencias/ct001/passo-20-pagina-confirmacao.png)

### Passo 21 — Verificar o pedido no banco de dados
Consulta executada via cliente Supabase da aplicação (`public.orders`, `id = 4`):

```json
{
  "id": 4,
  "customer_name": "João Silva",
  "order_type": "dine-in",
  "payment_method": "pix",
  "status": "pending",
  "total": 85.7,
  "items": [
    {
      "name": "Big Mock",
      "price": 39.9,
      "quantity": 2,
      "productId": "big-mock"
    },
    {
      "name": "Coca-Crash",
      "price": 5.9,
      "quantity": 1,
      "productId": "coca-crash"
    }
  ],
  "created_at": "2026-12-19T16:39:22.640855+00:00",
  "updated_at": "2026-12-19T16:39:47.607517+00:00"
}
```
- Todos os campos conferidos: `customer_name`, `order_type`, `payment_method`, `status`, `total`, `items` e atualização automática de `updated_at` via trigger após o `PATCH`.

![Passo 21 - Verificação no banco de dados](../evidencias/ct001/passo-21-verificacao-banco-dados.png)

### Passo 22 — Clicar no botão "Fazer Novo Pedido"
- Redirecionado para: `http://localhost:3000/` (opções `Para comer aqui` e `Para levar` visíveis)
- `localStorage` após reset:
  - `mcbugs-order-type`: `null` (removido)
  - `mcbugs-current-order`: `null` (removido)
  - `mcbugs-cart-items`: `"[]"` (chave mantida vazia)

![Passo 22 - Novo pedido e retorno à página inicial](../evidencias/ct001/passo-22-novo-pedido-pagina-inicial.png)

---

## ⚠️ Problemas Encontrados

1. **[UI/CSS — Média] Ícone da sacola com contador ocultado/cortado na página de detalhes do produto (`ProductDetail.tsx:58`)**
   - No Passo 9 (`/product/coca-crash`), com 2 itens no carrinho, o botão da sacola utiliza `className="absolute top-4 right-4 relative"`. A classe `relative` sobrescreve `absolute`, deslocando o botão para fora do container `overflow-hidden` (`top: 400`, `bottom: 448`, `left: -16`, enquanto a imagem tem `height: 384`). O atalho rápido para o carrinho fica invisível ao usuário.
2. **[Regra de Negócio / Dados — Baixa] `payment_method: "pix"` gravado provisoriamente antes da escolha do cliente (`Cart.tsx:20`)**
   - Ao clicar em `Finalizar` no drawer (Passo 16), o pedido é criado com `payment_method: "pix"` antes mesmo de o usuário acessar `/payment` e selecionar a forma de pagamento. Caso o usuário feche o navegador antes de escolher, o pedido fica registrado incorretamente como `pix` no banco.
3. **[Estado / `localStorage` — Baixa] Chave `mcbugs-cart-items` permanece gravada como `"[]"` após `resetOrder`**
   - Embora o carrinho esteja funcionalmente vazio, o `useEffect` de persistência em `CartContext.tsx` regrava `mcbugs-cart-items: "[]"` imediatamente após `localStorage.removeItem(CART_ITEMS_KEY)`.
4. **[Performance — Baixa] Latência elevada na criação do pedido (`POST /rest/v1/orders`)**
   - A criação do pedido `#4` levou **`5615ms`** (~5,6s). Embora o feedback visual (`"enviando a cozinha...."`) funcione, é um tempo alto para um totem de autoatendimento (pode indicar *cold start* ou latência de rede com o Supabase).
5. **[Acessibilidade — Baixa] Nomes acessíveis ausentes ou duplicados em botões**
   - Na tela inicial (`/`), os botões anunciam nome duplicado (`"Para comer aqui Para comer aqui"` e `"Para levar Para levar"`) por combinarem o `alt` da imagem e o `<span>` interno.
   - Botões de ícone (voltar, `-`, `+` e remover item no carrinho) não possuem `aria-label`.
6. **[Higiene de Código — Informativo] Estado inicial morto em `CheckoutDrawer.tsx:21`**
   - O componente declara `useState('Fernando')`, mas o `useEffect` executa `setName('')` na montagem enquanto `open === false`. Em runtime o campo abre corretamente vazio, porém o valor *hardcoded* deveria ser removido.

---

## 💡 Sugestões de Melhoria

1. **Corrigir o posicionamento do botão do carrinho em `ProductDetail.tsx`:** remover a classe conflitante `relative` (ou envolver o ícone em um `div` posicionado com `absolute top-4 right-4`) para que o badge com a quantidade de itens fique visível no canto superior direito.
2. **Gravar `payment_method: null` na criação do pedido:** a migration já permite `NULL` na coluna `payment_method`, permitindo distinguir pedidos que ainda não passaram pela escolha de pagamento daqueles onde o cliente realmente escolheu `PIX`.
3. **Preservar a categoria ativa no `/menu`:** após adicionar um item da aba `Bebidas` (Passo 10), o menu retorna para a aba padrão `Lanches`. Persistir a categoria via query string ou estado facilita adicionar vários itens da mesma categoria.
4. **Ajustar o texto de pagamento para pedidos `"dine-in"`:** na tela `/payment`, as três opções exibem *"Pagamento no balcão na hora da retirada"*. Para pedidos `"Comer no local"`, uma redação neutra ou contextualizada evita confusão.
5. **Adicionar `aria-label` e remover duplicação acessível:** incluir `aria-label` nos botões de ícone e definir `alt=""` nas imagens decorativas dentro dos botões de tipo de pedido na tela inicial.
6. **Habilitar *future flags* do React Router v7:** silencia os avisos de console durante a execução e prepara o projeto para upgrade futuro.
