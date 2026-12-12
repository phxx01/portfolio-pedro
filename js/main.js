/* ==========================================================================
   JavaScript Leve — Menu Mobile, Contraste Escuro/Claro e Revelação Suave
   O portfólio funciona 100% em HTML5 e CSS3 mesmo com JS desabilitado.
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js-enabled");

  /* -------------------- 1. Alternância de Tema (Padrão: Preto) -------------------- */
  const themeToggle = document.getElementById("theme-toggle");
  const STORAGE_KEY = "portfolio-pedro-theme";

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }

    if (themeToggle) {
      const icon = themeToggle.querySelector("i");
      if (icon) {
        icon.className = theme === "light" ? "ph ph-moon" : "ph ph-sun";
      }
      themeToggle.setAttribute(
        "aria-label",
        theme === "light" ? "Voltar para o modo escuro (fundo preto)" : "Alternar para o modo claro (fundo branco)"
      );
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const isLight = root.getAttribute("data-theme") === "light";
      const nextTheme = isLight ? "dark" : "light";
      applyTheme(nextTheme);
      localStorage.setItem(STORAGE_KEY, nextTheme);
    });
  }

  /* -------------------- 2. Menu Mobile -------------------- */
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(open) {
    if (!menuToggle || !siteNav) return;
    siteNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
    const icon = menuToggle.querySelector("i");
    if (icon) {
      icon.className = open ? "ph ph-x" : "ph ph-list";
    }
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* -------------------- 3. Revelação Suave ao Rolar -------------------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* -------------------- 4. Destaque Único do Link Ativo na Navegação -------------------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  let scrollTicking = false;

  function updateActiveNav() {
    scrollTicking = false;
    if (sections.length === 0) return;

    const scrollY = window.scrollY;
    const viewportBottom = scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    let activeId = sections[0].id;

    if (viewportBottom >= docHeight - 16) {
      activeId = sections[sections.length - 1].id;
    } else {
      const marker = scrollY + 140;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= marker) {
          activeId = sections[i].id;
        }
      }
    }

    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + activeId);
    });
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateActiveNav);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateActiveNav();

  /* -------------------- 5. Formulário de Contato (Validação + Mailto) -------------------- */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nome = contactForm.nome.value.trim();
      const email = contactForm.email.value.trim();
      const mensagem = contactForm.mensagem.value.trim();

      if (!nome || !email || !mensagem) {
        formFeedback.textContent = "Preencha nome, e-mail e mensagem antes de continuar.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = "Informe um endereço de e-mail válido.";
        return;
      }

      const assunto = encodeURIComponent("Contato pelo Portfólio — " + nome);
      const corpo = encodeURIComponent(
        "Nome: " + nome + "\nE-mail: " + email + "\n\nMensagem:\n" + mensagem
      );

      formFeedback.textContent = "Abrindo seu aplicativo de e-mail com a mensagem preenchida...";
      window.location.href = "mailto:pedrohpereirad@gmail.com?subject=" + assunto + "&body=" + corpo;
      contactForm.reset();
    });
  }
})();
