# Gelo Puro — site completo (loja de gelo em cubo)

Este é o código completo do seu site: páginas informativas, catálogo de produtos,
carrinho, checkout (sem pagamento online — o cliente envia o pedido e combina o
pagamento por WhatsApp/e-mail) e um painel administrativo simples para ver pedidos.

Este guia assume que você **nunca publicou um site antes**. Vá com calma, passo a passo.
Vai levar entre 20 e 40 minutos na primeira vez.

---

## O que você vai usar (tudo tem plano gratuito)

| Serviço | Para quê | Link |
|---|---|---|
| **GitHub** | guardar o código do site | github.com |
| **Vercel** | hospedar o site (colocar no ar) | vercel.com |
| **Supabase** | banco de dados (onde ficam produtos e pedidos) | supabase.com |

---

## Passo 1 — Criar o banco de dados (Supabase)

1. Crie uma conta em https://supabase.com (dá para entrar com o GitHub).
2. Clique em **New Project**.
3. Dê um nome (ex: `gelo-puro`), crie uma **senha do banco** (anote essa senha em algum lugar seguro) e escolha a região mais perto de você (ex: São Paulo).
4. Espere o projeto ser criado (leva ~2 minutos).
5. Dentro do projeto, clique no botão **Connect** (fica no topo da página do dashboard).
6. Vai abrir uma janela com opções de conexão. Selecione a aba **ORMs** e depois **Prisma**. O Supabase vai te mostrar **duas linhas prontas**: uma `DATABASE_URL` (porta 6543, com `?pgbouncer=true` no final) e uma `DIRECT_URL` (porta 5432). Este projeto usa as **duas**, exatamente com esses nomes — não precisa renomear nem escolher só uma.
7. Copie as duas linhas como estão. Elas se parecem com:
   ```
   DATABASE_URL="postgresql://postgres.xxxxxxxx:[SUA-SENHA]@aws-x-xxxxx.pooler.supabase.com:6543/postgres?pgbouncer=true"
   DIRECT_URL="postgresql://postgres.xxxxxxxx:[SUA-SENHA]@aws-x-xxxxx.pooler.supabase.com:5432/postgres"
   ```
   > Se a aba **ORMs → Prisma** não existir na sua versão do Supabase, use a aba **URI** para pegar a `DATABASE_URL` (porta 5432) e repita o processo trocando a porta para 6543 e adicionando `?pgbouncer=true` no final para a `DIRECT_URL` — ou me avise que te ajudo a montar as duas manualmente.
8. Substitua `[SUA-SENHA]` (ou `[YOUR-PASSWORD]`) nas duas linhas pela senha que você criou no passo 3 — apague o texto `[SUA-SENHA]` inteiro, incluindo os colchetes, e coloque só a senha no lugar. Guarde as duas linhas — você vai usar como `DATABASE_URL` e `DIRECT_URL` mais adiante.

   > ⚠️ **Erro comum #1 — caracteres especiais na senha**: se sua senha tiver símbolos (`@`, `#`, `%`, `/`, `?`, `:`, espaço, etc.), a conexão vai falhar, porque esses símbolos têm significado especial dentro de uma URL. Duas soluções:
   > 1. **Mais fácil**: no Supabase, gere uma nova senha só com letras e números (Project Settings → Database → Reset Database Password), evitando símbolos.
   > 2. Ou "escape" cada caractere especial da senha (troque `@` por `%40`, `#` por `%23`, `%` por `%25`, `/` por `%2F`, `?` por `%3F`, `:` por `%3A`, espaço por `%20`). O próprio Supabase costuma já entregar a string com a senha escapada quando você copia pelo botão **Connect** — nesse caso não mexa nela, só copie e cole como está.
   >
   > ⚠️ **Erro comum #2 — usar só uma das duas linhas**: se você colar só a `DATABASE_URL` (porta 6543) e deixar `DIRECT_URL` de fora, o site até roda, mas a criação das tabelas (Passo 4) vai falhar, porque a conexão da porta 6543 não suporta esse tipo de comando. Sempre configure as duas variáveis juntas.

---

## Passo 2 — Colocar o código no GitHub

1. Crie uma conta em https://github.com se não tiver.
2. Baixe e instale o **GitHub Desktop**: https://desktop.github.com (interface visual, sem precisar digitar comandos).
3. Abra o GitHub Desktop, faça login com sua conta do GitHub.
4. Extraia o arquivo `.zip` deste projeto em uma pasta no seu computador.
5. No GitHub Desktop: **File → Add Local Repository** e selecione essa pasta.
6. Ele vai perguntar se quer criar um repositório ali — clique em **Create a Repository**.
7. Clique em **Publish repository** (pode deixar como privado).

Pronto, seu código está no GitHub.

---

## Passo 3 — Publicar o site (Vercel)

1. Crie uma conta em https://vercel.com usando **login com GitHub** (mais fácil).
2. Clique em **Add New → Project**.
3. Escolha o repositório `gelo-puro` que você acabou de publicar.
4. Antes de clicar em Deploy, abra **Environment Variables** e adicione cada uma destas variáveis (uma por linha, nome e valor):

   | Nome | Valor |
   |---|---|
   | `DATABASE_URL` | a linha `DATABASE_URL` que você copiou do Supabase no Passo 1 |
   | `DIRECT_URL` | a linha `DIRECT_URL` que você copiou do Supabase no Passo 1 |
   | `AUTH_SECRET` | uma senha longa e aleatória, invente uma (ex: 40 caracteres misturando letras e números) |
   | `ADMIN_EMAIL` | o e-mail que você vai usar para logar no painel |
   | `SETUP_SECRET` | outra senha aleatória qualquer, você vai usar uma vez só no próximo passo |
   | `NEXT_PUBLIC_WHATSAPP_NUMBER` | seu número de WhatsApp com código do país, só números (ex: `5511900000000`) |

5. Clique em **Deploy**. Espere alguns minutos.

   > Durante esse deploy, o site já cria as tabelas do banco de dados sozinho (isso está configurado no comando de build do projeto) — você não precisa rodar nada no terminal para isso.

6. Quando terminar, a Vercel vai te dar uma URL tipo `https://gelo-puro.vercel.app`. **Copie essa URL.**

---

## Passo 4 — Criar os produtos de exemplo e o usuário admin (um clique, sem terminal)

1. No navegador, acesse (troque pelo seu domínio real e pela `SETUP_SECRET` que você definiu no Passo 3):
   ```
   https://gelo-puro.vercel.app/api/setup/seed?secret=SUA_SETUP_SECRET
   ```
2. Essa página vai mostrar um texto (JSON) confirmando que os produtos foram criados e, se for a primeira vez, uma **senha do admin gerada automaticamente**. **Copie essa senha agora** — ela só aparece uma vez.
3. Depois de usar essa rota, por segurança, você pode remover a variável `SETUP_SECRET` das configurações da Vercel (Project Settings → Environment Variables) e fazer um redeploy, para que essa URL pare de funcionar.

Pronto! Seu site já está no ar, com produtos cadastrados e pronto para receber pedidos.

---

## Passo 5 — Testar

1. Acesse sua URL da Vercel.
2. Adicione um produto ao carrinho, vá até o checkout e preencha o formulário.
3. Ao enviar, você cai numa página de confirmação com um botão **Enviar pelo WhatsApp** — ele abre uma conversa já com o resumo do pedido preenchido, para você combinar o pagamento e a entrega com o cliente.
4. Acesse `/admin/login` no seu site, entre com o e-mail (Passo 3) e a senha (Passo 4), e veja o pedido aparecer no painel.

---

## Avaliações do Google na página inicial (opcional)

A seção "Quem pede, volta" pode mostrar automaticamente a nota do Gelo B&B no Google e até 3 avaliações (com 4 ou 5 estrelas e com texto), puxadas direto do Google uma vez por dia. Sem a configuração abaixo, ela mostra só o botão "Ver avaliações no Google".

1. Entre em https://console.cloud.google.com com a conta Google da empresa e crie um projeto (ex: `gelo-bb-site`).
2. Em **APIs e serviços → Biblioteca**, procure **Places API (New)** e clique em **Ativar**. O Google pede um cartão para ativar o faturamento; como o site faz só 1 consulta por dia, o uso fica dentro do crédito mensal gratuito do Google.
3. Em **APIs e serviços → Credenciais**, clique em **Criar credenciais → Chave de API**. Depois clique na chave criada e, em **Restrições de API**, escolha só a **Places API (New)**.
4. Na Vercel, em **Settings → Environment Variables**, crie `GOOGLE_PLACES_API_KEY` com essa chave e faça um novo deploy (**Deployments → ⋯ → Redeploy**).

O site encontra o Gelo B&B pelo nome e endereço. Se aparecer o lugar errado, coloque o ID do lugar em `GOOGLE_PLACE_ID` (dá para descobrir o ID em https://developers.google.com/maps/documentation/places/web-service/place-id).

---

## Segurança — o que já está implementado

- **Proteção contra SQL Injection**: todo acesso ao banco passa pelo Prisma, que usa consultas parametrizadas — nunca SQL "cru" com dados do usuário.
- **Senhas do admin**: nunca ficam salvas em texto puro, apenas o hash (bcrypt).
- **Sessão do admin**: usa um cookie assinado (JWT) e `httpOnly`, então nem o JavaScript do navegador consegue lê-lo — dificulta roubo de sessão.
- **Preços recalculados no servidor**: o checkout nunca confia no preço que vem do navegador, sempre busca o preço real no banco.
- **Rota de configuração inicial protegida**: `/api/setup/seed` só funciona com a `SETUP_SECRET` correta, e você pode desativá-la depois de usar.
- **Página de confirmação do pedido não expõe dados sensíveis**: mostra só os itens e o total, nunca e-mail/telefone/endereço do cliente.
- **Limite de tentativas** (rate limiting) no login do admin e no checkout, para dificultar ataques automatizados.
- **Cabeçalhos de segurança HTTP** (HSTS, X-Frame-Options, etc.) configurados em `next.config.js`.

### O que considerar melhorar depois

- Trocar o rate limiter em memória por um serviço como [Upstash Redis](https://upstash.com) (gratuito), já que a Vercel roda múltiplas instâncias do site.
- Adicionar autenticação de dois fatores no painel admin.
- Adicionar uma tela para trocar a senha do admin pela interface (hoje precisa mexer no banco).
- Configurar backups automáticos do banco (o Supabase já oferece isso nos planos pagos).
- Se no futuro você quiser pagamento online de novo (Pix/cartão), dá pra adicionar um provedor como Mercado Pago, Stripe ou PagSeguro — é só pedir ajuda.

---

## Estrutura do projeto

```
src/
  app/            → páginas do site (Next.js App Router)
    api/          → rotas de backend (checkout, pedidos, admin, setup)
    admin/        → painel administrativo
    produtos/     → catálogo e página de produto
    checkout/     → formulário de pedido e página de confirmação
  components/     → componentes reutilizáveis (carrinho, cards, header...)
  lib/            → banco de dados, autenticação, validações
prisma/
  schema.prisma   → estrutura do banco de dados
  seed.ts         → script alternativo de seed via terminal (uso opcional/local)
```

## Rodando localmente (para testar no seu computador antes de publicar)

```
npm install
npm run dev
```

Depois abra http://localhost:3000 no navegador.

---

Qualquer dúvida em algum desses passos, é só perguntar — me diga em qual passo você travou e o que apareceu na tela.
