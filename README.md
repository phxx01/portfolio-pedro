# Portfólio Pessoal — Pedro Henrique Pereira Damacena

Site de portfólio pessoal responsivo em estilo **Editorial / Minimalista** (fundo preto `#000000` e elementos em branco `#FFFFFF`), desenvolvido manualmente com **HTML5 semântico**, **CSS3 puro** (sem frameworks) e **JavaScript leve** para o curso de **Análise e Desenvolvimento de Sistemas (IFTM — Campus Paracatu)**.

## Estrutura do Projeto

```text
portfolio-pedro/
├── index.html                 # Página principal (HTML5 semântico)
├── css/
│   └── style.css              # Folha de estilos manual (:root, Grid, Flexbox, animações)
├── js/
│   └── main.js                # Menu mobile, alternância de tema e navegação ativa
├── img/
│   ├── avatar-pedro.jpg       # Retrato editorial provisório (troque pela sua foto)
│   ├── projeto-techstore.jpg  # Projeto 01 — TechStore (JDBC + Threads)
│   ├── projeto-automacao.jpg  # Projeto 02 — Pipeline de Automação Audiovisual
│   ├── projeto-elevador-3d.jpg# Projeto 03 — Simulador 3D Procedural (Blender/Python)
│   └── projeto-realtime.jpg   # Projeto 04 — Painel Interativo Real-Time (Socket.IO)
└── README.md
```

## Requisitos Atendidos

- **Semântica HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<blockquote>`, `<footer>`.
- **Imagens com `alt` descritivo e `object-fit: cover`**: todas com nomes em minúsculas na pasta `img/` (compatível com servidores Linux / GitHub Pages).
- **Ícones Vetoriais**: biblioteca **Phosphor Icons** via CDN em botões, habilidades, projetos e redes sociais.
- **CSS3 Manual**: zero frameworks CSS; uso de variáveis `:root`, CSS Grid, Flexbox, Media Queries, `transition` em `:hover`/`:focus-visible` e `@keyframes`.
- **Responsividade**: testado em desktop (`1440px`) e mobile (`390px`) sem barra de rolagem horizontal.

## Como Personalizar Foto e Link do GitHub

1. **Trocar a foto de perfil**:
   - Salve sua foto na pasta `img/` com o nome `avatar-pedro.jpg` (substituindo o arquivo atual, mantendo tudo em minúsculas), **ou** salve com outro nome (ex.: `foto-pedro.jpg`) e atualize o `src` no `index.html`.
2. **Adicionar seu GitHub (e LinkedIn)**:
   - No `index.html`, procure por `SEU-USUARIO` e substitua pelo seu nome de usuário do GitHub.
   - Opcionalmente, atualize também o link do LinkedIn (`SEU-PERFIL`) e os links dos repositórios nos cards de projetos.

## Como Publicar no GitHub Pages (Gratuito)

1. Crie um repositório **Público** no GitHub (por exemplo, `portfolio-pedro`).
2. Na pasta do projeto, conecte e envie os arquivos:
   ```bash
   git remote add origin https://github.com/SEU-USUARIO/portfolio-pedro.git
   git push -u origin main
   ```
3. No GitHub, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`, e clique em **Save**.
5. Aguarde cerca de 1 minuto e teste a URL gerada (`https://SEU-USUARIO.github.io/portfolio-pedro/`) em uma **janela anônima**.
