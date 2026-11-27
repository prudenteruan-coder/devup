# Dev Up — Páginas que impulsionam seus planos

Plataforma web completa de criação de landing pages para pequenos negócios, MEIs, prestadores de serviços e empreendedores iniciantes — desenvolvida **100% em HTML, CSS e JavaScript puros**, sem frameworks, sem banco de dados externo e sem etapa de build.

## Funcionalidades preservadas

- **Página inicial institucional (`index.html`)**: cabeçalho responsivo com menu mobile, Hero com simulador interativo de edição ao vivo, 8 diferenciais, seção "Como funciona" em 4 etapas, 6 modelos demonstrativos com modal de pré-visualização real, seção "Sobre nós", formulário de contato institucional e rodapé com Privacidade e Termos.
- **Autenticação completa no navegador (`entrar.html`, `cadastro.html`, `recuperar-senha.html`)**: criação de conta, login, sessão persistente, proteção de rotas privadas, edição de perfil/senha e recuperação de senha com código temporário (hash SHA-256).
- **Dashboard do usuário (`dashboard.html`)**: visão geral com métricas, busca e filtro por status (*Publicada* / *Rascunho*), ações para editar, visualizar, publicar/retirar do ar, duplicar, excluir, copiar link compartilhável e baixar HTML pronto, além da caixa de entrada de **Contatos recebidos** e **Configurações da conta**.
- **Criador guiado em 5 etapas (`criar.html`)**:
  1. Informações do negócio (nome, segmento, descrição, serviço principal, público-alvo, cidade, WhatsApp, e-mail e redes sociais).
  2. Escolha entre 6 modelos visuais profissionais (com recomendação automática por segmento).
  3. Personalização com **sugestões automáticas de textos**, upload de imagem (com compressão automática), cores, fonte e serviços.
  4. Pré-visualização real nos modos **Desktop**, **Tablet** e **Celular**.
  5. Publicação com validação de slug e sugestão automática em caso de duplicidade.
- **Editor visual dividido (`editor.html`)**: painel esquerdo organizado em abas (*Textos, Serviços, Imagens, Cores, Seções, Contato, Publicação*), reordenação e ocultação de seções, pré-visualização ao vivo à direita, indicador de alterações não salvas, confirmação antes de sair e exportação da landing page em arquivo `.html` autônomo.
- **Página pública (`pagina.html`)**: abre por `?slug=nome-do-negocio`, modo prévia (`?preview=ID`) ou **link compartilhável universal** (`?p=...`) que funciona em qualquer dispositivo sem precisar de banco de dados, com botão de WhatsApp e formulário de captação com proteção anti-spam e LGPD.

## Estrutura do projeto

```text
DevUp/
├── index.html             # Página inicial institucional
├── entrar.html            # Login
├── cadastro.html          # Cadastro
├── recuperar-senha.html   # Recuperação e redefinição de senha
├── dashboard.html         # Painel do usuário (páginas, contatos e conta)
├── criar.html             # Criador guiado em 5 etapas
├── editor.html            # Editor visual dividido
├── pagina.html            # Visualizador público de landing pages
├── privacidade.html       # Política de Privacidade (LGPD)
├── termos.html            # Termos de Uso
├── assets/templates/      # Ilustrações SVG dos 6 modelos
├── css/
│   ├── base.css           # Identidade visual, paleta e componentes base
│   ├── home.css           # Estilos da página inicial
│   ├── app.css            # Estilos de auth, dashboard, wizard e editor
│   └── renderer.css       # Estilos das 6 variantes de landing page
└── js/
    ├── icons.js           # Ícones SVG inline e logotipo tipográfico Dev Up
    ├── utils.js           # Validações, XSS, slug, WhatsApp, imagens, link compartilhável
    ├── templates.js       # 6 modelos profissionais e segmentos
    ├── suggestions.js     # Sugestões automáticas de conteúdo
    ├── store.js           # Persistência organizada em localStorage
    ├── renderer.js        # Renderizador real e exportador de HTML autônomo
    ├── home.js            # Lógica da página inicial
    ├── auth.js            # Lógica de autenticação
    ├── dashboard.js       # Lógica do painel do usuário
    ├── wizard.js          # Lógica do criador em 5 etapas
    ├── editor.js          # Lógica do editor visual
    └── public-page.js     # Lógica da página pública
```

## Como executar ou publicar gratuitamente

- **Localmente**: basta abrir o arquivo `index.html` no navegador (ou usar a extensão *Live Server* no VS Code).
- **Vercel / GitHub Pages / Netlify (100% gratuito)**: basta importar o repositório diretamente — por ser HTML, CSS e JavaScript puro, não precisa de banco de dados, variáveis de ambiente nem comando de build.
