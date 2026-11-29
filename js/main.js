(function () {
  const config = globalThis.SITE_CONFIG;
  if (!config) return;

  const page = document.body.dataset.page || "";

  function withName(value) {
    return String(value || "").replaceAll("[NOME DA AGÊNCIA]", config.agencyName || "[NOME DA AGÊNCIA]");
  }

  function safeSrc(value) {
    const src = String(value || "").trim();
    if (!src) return "";
    if (/^(javascript|vbscript):/i.test(src)) return "";
    if (/^data:(?!image\/)/i.test(src)) return "";
    return src;
  }

  function safeHttpUrl(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(raw, window.location.href);
      if (url.protocol === "http:" || url.protocol === "https:") return url.href;
    } catch (error) {
      return "";
    }
    return "";
  }

  function whatsappHref(value) {
    const digits = String(value || "").replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) return "";
    return "https://wa.me/" + digits;
  }

  function emailHref(value) {
    const email = String(value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "";
    return "mailto:" + email;
  }

  function instagramHref(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return safeHttpUrl(raw);
    const handle = raw.replace(/^@/, "");
    if (!/^[\w.]{1,30}$/.test(handle)) return "";
    return "https://instagram.com/" + handle;
  }

  function instagramLabel(value) {
    const raw = String(value || "").trim();
    if (!raw) return "Instagram";
    if (/^https?:\/\//i.test(raw)) {
      try {
        const url = new URL(raw);
        const handle = url.pathname.split("/").filter(Boolean)[0];
        return handle ? "@" + handle : "Instagram";
      } catch (error) {
        return "Instagram";
      }
    }
    return raw.startsWith("@") ? raw : "@" + raw.replace(/^@/, "");
  }

  function applyIdentity() {
    document.querySelectorAll("[data-field='agencyName']").forEach((node) => {
      node.textContent = config.agencyName || "[NOME DA AGÊNCIA]";
    });
    document.querySelectorAll("[data-field='slogan']").forEach((node) => {
      node.textContent = config.slogan || "";
    });

    if (page === "home" && config.seo && config.seo.title) {
      document.title = withName(config.seo.title);
    } else {
      document.title = withName(document.title);
    }

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      const next = page === "home" && config.seo && config.seo.description
        ? config.seo.description
        : description.getAttribute("content");
      description.setAttribute("content", withName(next));
    }

    ["og:title", "og:description"].forEach((property) => {
      const tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) return;
      if (property === "og:title") tag.setAttribute("content", document.title);
      if (property === "og:description" && description) tag.setAttribute("content", description.getAttribute("content"));
    });

    const structured = document.getElementById("structured-data");
    if (structured && page === "home") {
      try {
        const data = JSON.parse(structured.textContent);
        data.name = config.agencyName || data.name;
        if (config.seo && config.seo.description) data.description = withName(config.seo.description);
        structured.textContent = JSON.stringify(data);
      } catch (error) {
        /* O texto visível da página continua válido mesmo se o bloco estruturado falhar. */
      }
    }

    if (config.siteUrl) {
      const base = String(config.siteUrl).replace(/\/$/, "");
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = base + window.location.pathname;
    }

    const year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function applyLogo() {
    document.querySelectorAll("[data-logo-slot]").forEach((slot) => {
      const src = safeSrc(config.logo && config.logo.src);
      if (!src) return;
      const image = document.createElement("img");
      image.alt = String((config.logo && config.logo.alt) || config.agencyName || "").trim();
      image.decoding = "async";
      const showLogo = () => {
        const mark = slot.querySelector(".logo-mark");
        if (mark) mark.style.display = "none";
        const name = slot.parentElement && slot.parentElement.querySelector(".brand__name");
        if (name) name.hidden = true;
        if (!image.parentElement) slot.prepend(image);
      };
      image.addEventListener("load", showLogo);
      image.src = src;
      if (image.complete && image.naturalWidth) showLogo();
    });
  }

  function applyChannel(name, href, label) {
    document.querySelectorAll(`[data-channel="${name}"]`).forEach((block) => {
      const link = block.querySelector("[data-channel-link]");
      const text = block.querySelector("[data-channel-text]");
      const empty = block.querySelector("[data-channel-empty]");
      if (href && link) {
        link.href = href;
        if (text) text.textContent = label;
        link.hidden = false;
        if (empty) empty.hidden = true;
      }
    });
  }

  function applyContacts() {
    const contact = config.contact || {};
    const email = emailHref(contact.email);
    const whatsapp = whatsappHref(contact.whatsapp);
    const instagram = instagramHref(contact.instagram);

    applyChannel("email", email, String(contact.email || "").trim());
    applyChannel("whatsapp", whatsapp, "(41) 99274-6873");
    applyChannel("instagram", instagram, instagramLabel(contact.instagram));

    document.querySelectorAll("[data-contact-cta='whatsapp']").forEach((cta) => {
      if (whatsapp) {
        cta.href = whatsapp;
        cta.target = "_blank";
        cta.rel = "noopener noreferrer";
      } else {
        cta.href = "#formulario";
        cta.removeAttribute("target");
        cta.removeAttribute("rel");
      }
    });

    document.querySelectorAll("[data-contact-cta='email']").forEach((cta) => {
      if (email) {
        cta.href = email;
        cta.removeAttribute("target");
        cta.removeAttribute("rel");
      } else {
        cta.href = "#formulario";
        cta.removeAttribute("target");
        cta.removeAttribute("rel");
      }
    });

    const status = document.getElementById("whatsapp-status");
    const note = document.getElementById("direct-contact-note");
    let message = "";
    if (whatsapp && email) {
      message = "O WhatsApp abre uma conversa. O e-mail abre o aplicativo de mensagens.";
    } else if (!whatsapp && !email) {
      message = "WhatsApp e e-mail ainda precisam do número e do endereço. Até lá, os botões levam ao formulário.";
    } else if (!whatsapp) {
      message = "O e-mail já abre direto. O WhatsApp ainda precisa do número e, por enquanto, leva ao formulário.";
    } else {
      message = "O WhatsApp já abre direto. O e-mail ainda precisa do endereço e, por enquanto, leva ao formulário.";
    }
    if (status) status.textContent = message;
    if (note) note.textContent = message;
  }

  function applyPhotos() {
    const photos = config.photos || {};
    document.querySelectorAll("[data-photo]").forEach((slot) => {
      const photo = photos[slot.dataset.photo];
      const src = safeSrc(photo && photo.src);
      if (!src) return;

      const frame = slot.querySelector("[data-photo-frame]");
      const placeholder = slot.querySelector("[data-photo-placeholder]");
      const error = slot.querySelector("[data-photo-error]");
      if (!frame) return;

      const image = document.createElement("img");
      image.alt = (photo && photo.alt) || "Foto";
      image.decoding = "async";
      image.hidden = true;
      if (photo && photo.position) image.style.objectPosition = photo.position;
      const show = () => {
        if (placeholder) placeholder.hidden = true;
        image.hidden = false;
      };
      image.addEventListener("load", show);
      image.addEventListener("error", () => {
        image.remove();
        if (placeholder) placeholder.hidden = false;
        if (error) error.hidden = false;
      });
      frame.appendChild(image);
      image.src = src;
      if (image.complete && image.naturalWidth > 0) show();
    });
  }

  function applyProjects() {
    const projects = config.projects || {};
    document.querySelectorAll("[data-project]").forEach((card) => {
      const data = projects[card.dataset.project] || {};
      const title = card.querySelector("[data-project-title]");
      const description = card.querySelector("[data-project-desc]");
      const badge = card.querySelector("[data-project-badge]");
      const category = card.querySelector("[data-project-category]");

      if (data.title && title) title.textContent = data.title;
      if (data.description && description) description.textContent = data.description;
      if (data.badge && badge) badge.textContent = data.badge;

      const src = safeSrc(data.image);
      const url = safeHttpUrl(data.url);
      const media = card.querySelector("[data-project-media]");

      if (src && media) {
        const image = document.createElement("img");
        image.alt = data.imageAlt || (title ? title.textContent : "Imagem do projeto");
        image.decoding = "async";
        image.loading = "lazy";
        image.addEventListener("load", () => {
          const mock = media.querySelector("[data-mock]");
          if (mock) mock.hidden = true;
          media.appendChild(image);
        });
        image.addEventListener("error", () => {
          const fallback = card.querySelector("[data-image-fallback]");
          if (fallback) fallback.hidden = false;
        });
        image.src = src;
      }

      const link = card.querySelector("[data-project-link]");
      if (url && link) {
        link.href = url;
        link.hidden = false;
      }

      const published = Boolean(src || url);
      if (published && data.badge !== "Projeto demonstrativo") {
        if (badge && !data.badge && category) badge.textContent = category.textContent;
        const note = card.querySelector("[data-demo-note]");
        if (note) note.hidden = true;
      }
    });
  }

  function initNav() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!header || !toggle || !nav) return;

    const label = toggle.querySelector(".nav-toggle__label");

    function closeMenu() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      if (label) label.textContent = "Menu";
    }

    function openMenu() {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      if (label) label.textContent = "Fechar";
    }

    toggle.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) closeMenu();
      else openMenu();
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 900) closeMenu();
    });

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-list a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.removeAttribute("aria-current"));
        const current = document.querySelector(`.nav-list a[href="#${entry.target.id}"]`);
        if (current) current.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -48% 0px", threshold: 0.01 });

    sections.forEach((section) => observer.observe(section));
  }

  function initFilters() {
    const toolbar = document.querySelector(".filters");
    const grid = document.getElementById("portfolio-grid");
    const status = document.getElementById("portfolio-status");
    if (!toolbar || !grid) return;

    const buttons = Array.from(toolbar.querySelectorAll("[data-filter]"));
    const cards = Array.from(grid.querySelectorAll("[data-category]"));

    function apply(filter) {
      let visible = 0;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      buttons.forEach((button) => {
        const active = button.dataset.filter === filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (status) {
        status.textContent = visible === 1
          ? "Mostrando 1 projeto."
          : "Mostrando " + visible + " projetos.";
      }
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => apply(button.dataset.filter));
    });
  }

  function initQuoteLinks() {
    const select = document.getElementById("servico");
    const name = document.getElementById("nome");
    document.querySelectorAll("[data-quote-service]").forEach((link) => {
      link.addEventListener("click", () => {
        const value = link.getAttribute("data-quote-service");
        if (select && value) select.value = value;
        window.setTimeout(() => {
          if (name) name.focus();
        }, 0);
      });
    });

    const orcamento = document.getElementById("orcamento-cta");
    if (orcamento && name) {
      orcamento.addEventListener("click", () => {
        window.setTimeout(() => name.focus(), 0);
      });
    }
  }

  function initForm() {
    const form = document.getElementById("formulario");
    if (!form) return;

    const status = document.getElementById("form-status");
    const connection = document.getElementById("form-connection");
    const submit = form.querySelector("[type='submit']");
    const endpoint = String((config.form && config.form.endpoint) || "").trim();
    const endpointUrl = safeHttpUrl(endpoint);

    if (connection) {
      connection.textContent = endpointUrl
        ? "Ao enviar, abre o Gmail com a mensagem pronta para Lorynbegui@gmail.com."
        : "O envio ainda precisa ser conectado. Nenhuma mensagem será transmitida — os dados ficam apenas nesta página.";
    }

    const sentFlag = new URLSearchParams(window.location.search).get("enviado") === "1";

    function setStatus(message, tone) {
      if (!status) return;
      status.textContent = message;
      status.className = "form-status form-status--" + tone;
    }

    if (sentFlag) {
      setStatus("Mensagem enviada. Obrigado pelo contato.", "success");
      const contato = document.getElementById("contato");
      if (contato) contato.scrollIntoView();
      if (status) status.focus();
    }

    function fieldError(input, message) {
      const error = document.getElementById(input.id + "-erro");
      input.setAttribute("aria-invalid", "true");
      if (error) {
        error.hidden = false;
        error.textContent = message;
        input.setAttribute("aria-describedby", error.id);
      }
    }

    function clearField(input) {
      const error = document.getElementById(input.id + "-erro");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      if (error) {
        error.hidden = true;
        error.textContent = "";
      }
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const nome = document.getElementById("nome");
      const email = document.getElementById("email");
      const servico = document.getElementById("servico");
      const mensagem = document.getElementById("mensagem");
      const privacidade = document.getElementById("privacidade");
      const honeypot = document.getElementById("empresa-site");
      [nome, email, servico, mensagem, privacidade].forEach(clearField);

      let invalid = null;
      const nameValue = nome.value.trim();
      const emailValue = email.value.trim();
      const messageValue = mensagem.value.trim();

      if (!/^[\p{L}\s'.-]{2,80}$/u.test(nameValue)) {
        fieldError(nome, "Informe seu nome, com pelo menos 2 letras.");
        invalid = invalid || nome;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue) || emailValue.length > 120) {
        fieldError(email, "Informe um e-mail válido.");
        invalid = invalid || email;
      }
      if (!servico.value) {
        fieldError(servico, "Selecione o serviço desejado.");
        invalid = invalid || servico;
      }
      if (messageValue.length < 10 || messageValue.length > 2000) {
        fieldError(mensagem, "Escreva uma mensagem com pelo menos 10 caracteres.");
        invalid = invalid || mensagem;
      }
      if (!privacidade.checked) {
        fieldError(privacidade, "Confirme a autorização para que o contato possa ser respondido.");
        invalid = invalid || privacidade;
      }

      if (invalid) {
        setStatus("Revise os campos destacados para continuar.", "error");
        invalid.focus();
        return;
      }

      if (honeypot && honeypot.value.trim()) {
        setStatus("Não foi possível enviar esta mensagem.", "error");
        return;
      }

      if (!endpointUrl) {
        setStatus("Nenhuma mensagem foi enviada. O formulário está pronto, mas o serviço de envio ainda não foi conectado.", "pending");
        return;
      }

      if (submit) {
        submit.disabled = true;
        submit.textContent = "Enviando…";
      }

      const servicoTexto = servico.selectedIndex >= 0 ? servico.options[servico.selectedIndex].text : servico.value;
      const destino = (config.contact && config.contact.email) || "Lorynbegui@gmail.com";
      const corpo = [
        "Nome: " + nameValue,
        "E-mail: " + emailValue,
        "Serviço: " + servicoTexto,
        "",
        messageValue
      ].join("\n");
      const gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(destino)
        + "&su=" + encodeURIComponent("Nova mensagem do site LUMORA DIGITAL")
        + "&body=" + encodeURIComponent(corpo);
      window.location.href = gmail;
      setStatus("Abrindo o Gmail com a mensagem para " + destino + ".", "success");
      if (status) status.focus();
      if (submit) {
        submit.disabled = false;
        submit.textContent = "Enviar mensagem";
      }
    });
  }

  function initPortfolioSound() {
    var slot = document.getElementById("portfolio-yt-slot");
    var button = document.getElementById("sound-toggle");
    if (!slot || !button) return;

    var player = null;
    var paused = false;
    var armOnReady = false;

    function paint(playing) {
      button.setAttribute("aria-pressed", playing ? "true" : "false");
      button.textContent = playing ? "Pausar som" : "Ouvir";
    }

    function play() {
      if (!player || !player.unMute || !player.playVideo) {
        armOnReady = true;
        return;
      }
      paused = false;
      armOnReady = false;
      player.unMute();
      player.setVolume(80);
      player.playVideo();
      paint(true);
    }

    function silence() {
      paused = true;
      armOnReady = false;
      try {
        if (player) {
          player.setVolume(0);
          player.mute();
          player.pauseVideo();
          player.stopVideo();
        }
      } catch (err) {}
      paint(false);
    }

    window.onYouTubeIframeAPIReady = function () {
      player = new window.YT.Player("portfolio-yt", {
        width: 200,
        height: 200,
        videoId: "FiJe1dntIvA",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          playsinline: 1,
          loop: 1,
          playlist: "FiJe1dntIvA",
          origin: window.location.origin
        },
        events: {
          onReady: function (event) {
            event.target.mute();
            if (armOnReady && !paused) play();
          },
          onStateChange: function (event) {
            if (paused && event.data === window.YT.PlayerState.PLAYING) {
              event.target.mute();
              event.target.pauseVideo();
            }
          }
        }
      });
    };

    var api = document.createElement("script");
    api.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(api);

    document.addEventListener("pointerdown", function (event) {
      if (paused || button.contains(event.target)) return;
      play();
    }, true);

    button.addEventListener("pointerdown", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (button.getAttribute("aria-pressed") === "true") silence();
      else play();
    }, true);
  }

  applyIdentity();
  applyLogo();
  applyContacts();
  applyPhotos();
  applyProjects();
  initNav();
  initScrollSpy();
  initFilters();
  initQuoteLinks();
  initForm();
  initPortfolioSound();
})();
