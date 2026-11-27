/* ==========================================================================
   Regis Rodrigues — Interações leves e acessíveis (Vanilla JS)
   ========================================================================== */

(function () {
  "use strict";

  var WHATSAPP_NUMBER = "5511964654547";
  var BROKER_EMAIL = "corretorregis@bol.com.br";

  var header = document.querySelector(".site-header");
  var floatingWa = document.querySelector(".floating-wa");
  var menuToggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("menu-principal");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav__link"));

  // 1. Sombra sutil no cabeçalho e exibição do WhatsApp flutuante após a primeira dobra
  function updateHeaderScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 12);
    }
    if (floatingWa) {
      floatingWa.classList.toggle("is-visible", y > 360);
    }
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  // 2. Menu mobile acessível
  function setMenuOpen(open) {
    if (!menuToggle || !nav) return;
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        menuToggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // 3. Destaque da seção ativa na navegação
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeId = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === activeId);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // 4. Atalhos de assunto (cards de imóveis e chips do formulário)
  var assuntoInput = document.getElementById("campo-assunto");
  var nomeInput = document.getElementById("campo-nome");
  var topicChips = Array.prototype.slice.call(document.querySelectorAll(".topic-chip"));
  var prefillTriggers = Array.prototype.slice.call(document.querySelectorAll(".js-prefill-subject"));

  function selectTopic(topic) {
    if (assuntoInput) {
      assuntoInput.value = topic;
    }
    topicChips.forEach(function (chip) {
      chip.classList.toggle("is-selected", chip.getAttribute("data-topic") === topic);
    });
  }

  topicChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var topic = chip.getAttribute("data-topic") || "";
      selectTopic(topic);
      if (assuntoInput) assuntoInput.focus();
    });
  });

  prefillTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var subject = trigger.getAttribute("data-subject");
      if (subject) {
        selectTopic(subject);
        window.setTimeout(function () {
          if (nomeInput) nomeInput.focus({ preventScroll: true });
        }, 450);
      }
    });
  });

  // 5. Copiar e-mail com feedback acessível
  var copyBtn = document.getElementById("btn-copiar-email");
  var copyStatus = document.getElementById("status-copiar-email");

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener("click", function () {
      var text = copyBtn.getAttribute("data-copy") || BROKER_EMAIL;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            copyStatus.textContent = "Copiado!";
            window.setTimeout(function () {
              copyStatus.textContent = "";
            }, 2500);
          })
          .catch(function () {
            copyStatus.textContent = text;
          });
      } else {
        copyStatus.textContent = text;
      }
    });
  }

  // 6. Formulário da prévia demonstrativa (validação + preparação para WhatsApp e e-mail)
  var form = document.getElementById("form-contato");
  var emailInput = document.getElementById("campo-email");
  var mensagemInput = document.getElementById("campo-mensagem");
  var erroNome = document.getElementById("erro-nome");
  var erroEmail = document.getElementById("erro-email");

  var resultBox = document.getElementById("form-result");
  var resultPreview = document.getElementById("form-result-preview");
  var btnWhats = document.getElementById("btn-enviar-whats");
  var btnEmail = document.getElementById("btn-enviar-email");
  var btnEditar = document.getElementById("btn-editar-form");

  function clearFieldError(input, errorEl) {
    if (!input || !errorEl) return;
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
  }

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    input.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
  }

  if (nomeInput && erroNome) {
    nomeInput.addEventListener("input", function () {
      clearFieldError(nomeInput, erroNome);
    });
  }

  if (emailInput && erroEmail) {
    emailInput.addEventListener("input", function () {
      clearFieldError(emailInput, erroEmail);
    });
  }

  if (form && resultBox && resultPreview && btnWhats && btnEmail) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nome = (nomeInput ? nomeInput.value : "").trim();
      var email = (emailInput ? emailInput.value : "").trim();
      var assunto = (assuntoInput ? assuntoInput.value : "").trim() || "Consulta de imóveis";
      var mensagem = (mensagemInput ? mensagemInput.value : "").trim();

      var valid = true;
      clearFieldError(nomeInput, erroNome);
      clearFieldError(emailInput, erroEmail);

      if (!nome) {
        setFieldError(nomeInput, erroNome, "Por favor, informe seu nome.");
        valid = false;
      }

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        setFieldError(emailInput, erroEmail, "Por favor, informe seu e-mail.");
        valid = false;
      } else if (!emailPattern.test(email)) {
        setFieldError(emailInput, erroEmail, "Informe um endereço de e-mail válido.");
        valid = false;
      }

      if (!valid) {
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var resumoLinhas = [
        "Olá Regis, meu nome é " + nome + ".",
        "Assunto: " + assunto,
        "E-mail para retorno: " + email
      ];
      if (mensagem) {
        resumoLinhas.push("Mensagem: " + mensagem);
      }

      var textoFinal = resumoLinhas.join("\n");
      resultPreview.textContent = textoFinal;

      btnWhats.href =
        "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(textoFinal);
      btnEmail.href =
        "mailto:" +
        BROKER_EMAIL +
        "?subject=" +
        encodeURIComponent("[Contato Site] " + assunto) +
        "&body=" +
        encodeURIComponent(textoFinal);

      resultBox.hidden = false;
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  if (btnEditar && resultBox && nomeInput) {
    btnEditar.addEventListener("click", function () {
      resultBox.hidden = true;
      nomeInput.focus();
    });
  }
})();
