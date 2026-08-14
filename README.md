# Efatá — App

Rede social cristã. Feed, grupos por igreja/cidade, pedidos de oração ("Estou orando") e perfil — conectado ao Supabase.

## 1. Rodar localmente

Pré-requisito: [Node.js](https://nodejs.org) instalado (versão 18+).

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. Teste no navegador do celular acessando o IP da sua máquina na mesma rede (o terminal do Vite mostra esse endereço com `--host`).

## 2. Banco de dados

Já está conectado ao seu projeto Supabase (`src/lib/supabaseClient.js`).
Antes de usar o app, rode o arquivo `efata-schema-supabase.sql` (enviado anteriormente) no **SQL Editor** do painel do Supabase, se ainda não rodou — ele cria todas as tabelas, triggers e regras de segurança (RLS).

## 3. Publicar online (grátis)

Recomendado: **Vercel** ou **Netlify** — ambos têm plano gratuito e deploy direto de uma pasta.

**Vercel (mais simples):**
1. Crie conta em vercel.com
2. `npm install -g vercel` (ou use a interface web e arraste a pasta do projeto)
3. Rode `vercel` dentro da pasta do projeto e siga as instruções

Depois de publicado, o link (ex: `efata.vercel.app`) já funciona como PWA — no celular, abrir o site e escolher "Adicionar à tela inicial" instala como app.

## 4. O que falta pra virar produção completa

- [ ] Ícones reais do app (192x192 e 512x512) em `/public` — hoje o manifest aponta pra arquivos que ainda não existem
- [ ] Domínio próprio (efata.app, como definido)
- [ ] Comentários (schema já existe, tela ainda não foi construída)
- [ ] Painel de moderação/admin (fila de denúncias)
- [ ] Push notifications reais (hoje as notificações só são gravadas no banco, sem envio ainda)
- [ ] Upload de foto de perfil/mídia em posts (Supabase Storage)

## Estrutura

```
src/
  lib/supabaseClient.js   → conexão com o banco
  components/
    AuthForm.jsx           → login/cadastro
    Feed.jsx                → feed + publicar post
    PostCard.jsx             → card de post + botão "estou orando"
    Groups.jsx               → listar/criar/entrar em grupos
    Profile.jsx               → perfil do usuário
  App.jsx                   → navegação entre abas
```
