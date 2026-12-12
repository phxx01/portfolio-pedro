# Pedro Henrique Pereira Damacena — Portfólio

> Portfólio pessoal em estilo **Editorial / Minimalista** (monocromático preto e branco), construído manualmente com **HTML5 semântico**, **CSS3 puro** e **JavaScript leve**.

[![Site Online](https://img.shields.io/badge/GitHub%20Pages-Online-000000?style=flat-square&logo=github)](https://phxx01.github.io/portfolio-pedro/)
[![HTML5](https://img.shields.io/badge/HTML5-Sem%C3%A2ntico-000000?style=flat-square&logo=html5&logoColor=white)](index.html)
[![CSS3](https://img.shields.io/badge/CSS3-Puro-000000?style=flat-square&logo=css3&logoColor=white)](css/style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-000000?style=flat-square&logo=javascript&logoColor=white)](js/main.js)
[![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-000000?style=flat-square)](LICENSE)

**Acesse o site publicado:** https://phxx01.github.io/portfolio-pedro/

---

## Sobre o Projeto

Desenvolvido sem o uso de frameworks CSS (sem Bootstrap ou Tailwind), o portfólio adota uma identidade visual de alto contraste — fundo preto absoluto (`#000000`) com tipografia e elementos em branco (`#FFFFFF`) — destacando projetos e competências voltados para **Banco de Dados**, **Estruturas de Dados** e **Desenvolvimento Back-End**.

### Destaques Técnicos

- **HTML5 Semântico:** uso estruturado de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<blockquote>` e `<footer>`, além de atributos de acessibilidade (`aria-label`, `alt` descritivo e link *skip-to-content*).
- **CSS3 Manual:** variáveis em `:root`, **CSS Grid** e **Flexbox**, *Media Queries* responsivas sem rolagem horizontal, `object-fit: cover` nas imagens, `transition` em interações (`:hover` / `:focus-visible`) e animações com `@keyframes`.
- **Tipografia & Ícones:** combinação de *Instrument Serif*, *Inter* e *JetBrains Mono* (Google Fonts) com ícones vetoriais **Phosphor Icons**.
- **JavaScript Leve:** menu responsivo para dispositivos móveis, alternância de contraste (modo escuro padrão / modo claro), destaque dinâmico da seção ativa na navegação e revelação suave ao rolar a página.

---

## Seções

| Seção | Conteúdo |
| :--- | :--- |
| **Início** | Apresentação principal, foto de perfil, área de foco e chamadas para ação. |
| **Sobre Mim** | Trajetória acadêmica em Análise e Desenvolvimento de Sistemas (IFTM) e objetivos profissionais. |
| **Habilidades** | Stack organizada por área: Banco de Dados, Estruturas & Back-End, Desenvolvimento Web e Ferramentas. |
| **Projetos** | Status atual e vitrine dos trabalhos **TechStore (JDBC + Threads)** e **Painel Interativo Real-Time (Node.js + Socket.IO)**. |
| **Contato** | Links diretos para E-mail, Instagram e GitHub, além de formulário de contato estilizado. |

---

## Estrutura de Arquivos

```text
portfolio-pedro/
├── index.html                  # Estrutura principal da página
├── css/
│   └── style.css               # Estilos manuais, variáveis :root, responsividade e animações
├── js/
│   └── main.js                 # Menu mobile, tema claro/escuro e interações leves
├── img/
│   ├── foto-pedro.webp         # Foto de perfil
│   ├── projeto-techstore.jpg   # Visual do projeto TechStore (JDBC + Threads)
│   └── projeto-realtime.jpg    # Visual do projeto Painel Real-Time (Socket.IO)
├── LICENSE
└── README.md
```

---

## Como Executar Localmente

Clone o repositório e abra o arquivo `index.html` diretamente no navegador ou utilize um servidor estático local:

```bash
git clone https://github.com/phxx01/portfolio-pedro.git
cd portfolio-pedro
```

```bash
# Exemplo com Python
python -m http.server 8080
```

Depois acesse `http://localhost:8080`.

---

## Autor

**Pedro Henrique Pereira Damacena**

- **GitHub:** [github.com/phxx01](https://github.com/phxx01)
- **Instagram:** [@ph._pereira](https://instagram.com/ph._pereira)
- **E-mail:** [pedrohpereirad@gmail.com](mailto:pedrohpereirad@gmail.com)
