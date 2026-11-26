# Dev Up — Páginas que impulsionam seus planos

Plataforma web full-stack para criação, personalização, pré-visualização e publicação de landing pages profissionais voltadas a pequenos negócios, MEIs, prestadores de serviços e profissionais autônomos — **sem necessidade de programação**.

---

## Principais funcionalidades

- **Site institucional completo** (`/`): apresentação da Dev Up, demonstração interativa ao vivo, 8 diferenciais, seção "Como funciona" em 4 etapas, vitrine com pré-visualização real de 6 modelos por segmento, "Sobre nós", formulário de contato funcional e páginas legais ([Política de Privacidade](/privacidade) e [Termos de Uso](/termos)).
- **Sistema real de autenticação e sessões**:
  - Cadastro de usuário (`/cadastro`) com senhas criptografadas com `bcryptjs`.
  - Login (`/entrar`) com cookies HTTP-only assinados (`jose`) + validação de sessão no banco de dados.
  - Logout seguro com revogação da sessão no servidor.
  - Recuperação e redefinição de senha (`/recuperar-senha` e `/redefinir-senha`) com token de uso único e expiração.
  - Edição de perfil e troca de senha (`/dashboard/conta`).
  - Proteção de rotas privadas via middleware + verificação de proprietário em todas as APIs e páginas.
- **Dashboard do usuário** (`/dashboard`):
  - Resumo de páginas criadas, publicadas e contatos recebidos.
  - Listagem em cards com status (`Rascunho` / `Publicada`), link público copiável, editar, visualizar, publicar/retirar do ar, duplicar e excluir com confirmação.
- **Criador guiado de landing pages em 5 etapas** (`/dashboard/nova`):
  1. Informações do negócio (nome, segmento, descrição, serviço principal, público-alvo, cidade, WhatsApp/telefone, e-mail e redes sociais).
  2. Escolha entre **6 modelos distintos e funcionais** (Barbearia, Salão/Estética, Gastronomia, Manutenção/Serviços, Consultoria e Autônomo).
  3. Personalização sem código (textos, serviços, imagens com upload seguro ou URL, paletas e cores, ordem/visibilidade de seções, WhatsApp e redes sociais) + **sugestões automáticas de conteúdo** (arquitetura preparada para futura integração com IA).
  4. Pré-visualização real em **Desktop, Tablet e Celular**.
  5. Publicação com validação de slug (`/p/nome-do-negocio`), prevenção de URLs duplicadas e opção de salvar como rascunho ou publicar imediatamente.
- **Editor visual em tela dividida** (`/dashboard/paginas/[id]/editar`):
  - Painel esquerdo baseado em formulários e abas + pré-visualização instantânea à direita.
  - Indicador de alterações não salvas, confirmação antes de descartar mudanças, troca de modelo, salvar, visualizar e publicar/despublicar.
- **Páginas públicas e captação de clientes** (`/p/[slug]`):
  - Acesso público sem login para páginas publicadas (páginas em rascunho retornam 404 publicamente e só podem ser vistas pelo dono em `/preview/[id]`).
  - Botão de WhatsApp com mensagem pré-definida.
  - Formulário de contato com validação no servidor (`zod`), consentimento LGPD, honeypot anti-spam e limitação de taxa.
  - Caixa de entrada de contatos (`/dashboard/contatos`) restrita ao proprietário da página, com filtro por página, marcar lida/não lida e atalho de resposta por e-mail ou WhatsApp.

---

## Tecnologias utilizadas

- **Next.js 15 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Prisma ORM** (SQLite configurado para execução local imediata; pronto para PostgreSQL em produção via `docker-compose.yml`)
- **Autenticação**: `bcryptjs` + `jose` + sessões persistidas em banco
- **Validação**: `zod`
- **Ícones**: `lucide-react`

### Decisão sobre o banco de dados

Para garantir que o projeto funcione imediatamente após a instalação sem depender de um servidor PostgreSQL previamente rodando, o `prisma/schema.prisma` inicia configurado com **SQLite (`file:./dev.db`)** mantendo todos os relacionamentos, índices e migrações do Prisma. Para produção (ou caso queira usar PostgreSQL localmente), veja a seção de PostgreSQL abaixo.

---

## Pré-requisitos

- **Node.js** 20 ou superior
- **npm** 10 ou superior

---

## Como instalar e executar localmente

1. **Instale as dependências:**

   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente:**

   Copie o arquivo `.env.example` para `.env`:

   ```bash
   cp .env.example .env
   ```

   No Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Defina um valor forte para `AUTH_SECRET` em `.env`.

3. **Execute as migrações e popule os modelos iniciais:**

   ```bash
   npx prisma migrate dev
   npm run db:seed
   ```

4. **Inicie o servidor de desenvolvimento:**

   ```bash
   npm run dev
   ```

5. Acesse **[http://localhost:3000](http://localhost:3000)** no navegador.

---

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local de desenvolvimento |
| `npm run build` | Gera o Prisma Client e compila a aplicação para produção |
| `npm run start` | Executa a aplicação compilada em modo produção |
| `npm run typecheck` | Verifica erros de tipagem TypeScript |
| `npm run db:migrate` | Cria e aplica migrações Prisma em desenvolvimento |
| `npm run db:deploy` | Aplica migrações pendentes em produção |
| `npm run db:seed` | Sincroniza os 6 modelos oficiais no banco de dados |
| `npm run db:studio` | Abre o Prisma Studio para inspeção visual do banco |

---

## Usando PostgreSQL (Local com Docker ou Produção)

1. Suba o banco PostgreSQL local (opcional via Docker):

   ```bash
   docker compose up -d
   ```

2. Em `prisma/schema.prisma`, altere o bloco `datasource db`:

   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

3. Atualize `DATABASE_URL` no `.env` apontando para o PostgreSQL:

   ```env
   DATABASE_URL="postgresql://devup:devup_password@localhost:5432/devup?schema=public"
   ```

4. Gere novas migrações (ou aplique com `npx prisma db push` / `npx prisma migrate deploy`) e rode `npm run db:seed`.

---

## Orientações para publicação em produção

- Configure `DATABASE_URL` apontando para um banco gerenciado (ex.: Neon, Supabase, RDS ou Cloud SQL com PostgreSQL).
- Defina um `AUTH_SECRET` aleatório de pelo menos 32 caracteres.
- Configure `NEXT_PUBLIC_APP_URL` com o domínio HTTPS final da aplicação.
- Opcionalmente, preencha `NEXT_PUBLIC_SUPPORT_EMAIL`, `NEXT_PUBLIC_SUPPORT_WHATSAPP` e `NEXT_PUBLIC_COMPANY_LOCATION` para exibir os contatos institucionais no rodapé.
- Para envio real de e-mails de recuperação de senha em produção, conecte um provedor transacional (como Resend, Postmark ou SMTP) em `src/app/api/auth/forgot-password/route.ts`.
- Para uploads persistentes em plataformas serverless (como Vercel), recomenda-se substituir o armazenamento local em `public/uploads` em `src/app/api/upload/route.ts` por um bucket S3, Cloudflare R2 ou Vercel Blob.

---

## Estrutura de pastas

```text
├── prisma/
│   ├── migrations/          # Migrações do banco de dados
│   ├── schema.prisma        # Modelagem (User, Session, PasswordResetToken, Template, LandingPage, ContactLead, PlatformContact)
│   └── seed.ts              # Carga inicial dos 6 modelos oficiais
├── public/
│   ├── templates/           # Pré-visualizações SVG dos modelos
│   └── uploads/             # Uploads locais de imagens dos usuários
├── src/
│   ├── app/
│   │   ├── api/             # Endpoints REST (auth, pages, leads, templates, suggestions, upload, platform-contact)
│   │   ├── cadastro/        # Criação de conta
│   │   ├── dashboard/       # Painel, criador guiado (/nova), editor (/paginas/[id]/editar), contatos e conta
│   │   ├── entrar/          # Login
│   │   ├── p/[slug]/        # Landing pages públicas publicadas
│   │   ├── preview/[id]/    # Pré-visualização privada do proprietário
│   │   ├── privacidade/     # Política de Privacidade (LGPD)
│   │   ├── recuperar-senha/ # Solicitação de recuperação de senha
│   │   ├── redefinir-senha/ # Redefinição de senha por token
│   │   └── termos/          # Termos de Uso
│   ├── components/
│   │   ├── brand/           # Logotipo Dev Up
│   │   ├── dashboard/       # Shell lateral, lista de páginas, inbox de contatos e conta
│   │   ├── editor/          # Editor visual, painel de abas e prévia multi-dispositivo
│   │   ├── home/            # Landing page institucional interativa
│   │   ├── renderer/        # Motor de renderização das landing pages criadas
│   │   └── wizard/          # Assistente guiado em 5 etapas
│   ├── lib/                 # Prisma, autenticação, validações Zod, sugestões, templates, slug e rate limit
│   ├── types/               # Tipagens TypeScript do domínio
│   └── middleware.ts        # Proteção de rotas privadas
├── docker-compose.yml       # PostgreSQL pronto para uso com Docker
└── .env.example             # Modelo de variáveis de ambiente
```

