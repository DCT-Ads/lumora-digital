/* =========================================================
   Configuração do portfólio
   Edite somente este arquivo para personalizar identidade,
   contatos, fotos, logo, envio do formulário e projetos.
   Deixe vazio o que você ainda não tiver.
   Não invente telefone, e-mail ou rede social.
   ========================================================= */

const SITE_CONFIG = {
  agencyName: "LUMORA DIGITAL",

  slogan: "Estratégia, criatividade e tecnologia para transformar ideias em resultados.",

  seo: {
    title: "LUMORA DIGITAL | Gestora de tráfego, portfólios, pressel e copys",
    description:
      "LUMORA DIGITAL. Portfólios, páginas de vendas (pressel), copys, sites profissionais, design e campanhas para marcas e empreendedores."
  },

  /* URL pública, quando o site estiver no ar. Ex.: "https://www.seudominio.com.br" */
  siteUrl: "https://lumora-digital-six.vercel.app",

  /* Logotipo. Ex.: logo: { src: "assets/logo.svg", alt: "Nome da agência" } */
  logo: {
    src: "assets/logo/lumora-header.png",
    alt: "LUMORA DIGITAL"
  },

  /*
    Três fotos reais.
    fullBody  → corpo inteiro, proporção sugerida 3:5 (ex.: 900×1500)
    halfBody1 → meio corpo, proporção sugerida 3:4 (ex.: 900×1200)
    halfBody2 → meio corpo, proporção sugerida 3:4
    Caminhos relativos à raiz do site, por exemplo "assets/fotos/corpo-inteiro.jpg".
    Ajuste o alt para descrever a foto de verdade.
    position controla o enquadramento: "center top", "center center" ou "center 20%".
  */
  photos: {
    fullBody: {
      src: "assets/fotos/corpo-inteiro.jpg",
      alt: "Foto de corpo inteiro com conjunto azul-bebê, sentada em uma poltrona",
      position: "center center"
    },
    halfBody1: {
      src: "assets/fotos/meio-corpo-1.jpg",
      alt: "Retrato de meio corpo com boné do Brasil e blusa bege",
      position: "center 32%"
    },
    halfBody2: {
      src: "assets/fotos/meio-corpo-2.jpg",
      alt: "Retrato de meio corpo em frente ao computador, com fone de ouvido",
      position: "74% center"
    }
  },

  contact: {
    email: "Lorynbegui@gmail.com",
    /* DDI 55 + DDD 41 + celular 992746873 */
    whatsapp: "5541992746873",
    /* URL completa ou @usuario. Ex.: "https://instagram.com/seuperfil" */
    instagram: ""
  },

  /*
    Envio do formulário.
    Enquanto endpoint estiver vazio, o site valida os campos e avisa que
    nenhuma mensagem foi transmitida.
    Quando houver um serviço real, cole a URL dele.
    O FormSubmit recebe o formulário neste endereço e entrega em Lorynbegui@gmail.com.
  */
  form: {
    endpoint: "https://formsubmit.co/Lorynbegui@gmail.com"
  },

  /*
    Troca dos projetos demonstrativos.
    Preencha image, imageAlt e url para publicar um trabalho real.
    title, description e badge são opcionais.
    badge vazio + imagem ou link: o selo "Projeto demonstrativo" sai do cartão.
    Para manter o aviso de demonstração, use badge: "Projeto demonstrativo".
  */
  projects: {
    "dct-nutri": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "https://dct-nutri.vercel.app/LUMORA" },
    "livro-luna": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "https://deploy-vendas-rho.vercel.app/" },
    "celeiro-financeiro": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "https://celeiro-financeiro-radar-global.vercel.app/?Semeador" },
    "aprenda-brincando": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "https://aprenda-brincando-gold.vercel.app/" },
    "site-nayara": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "https://nayara-rosa-app.vercel.app/" },
    "sua-rota": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "https://sua-rota-passageiros.vercel.app/" },
    "agencia-dct": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "https://agencia-dctnamaluads20.vercel.app/" },
    "saas-radar-global": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "" },
    "google-ads": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "" },
    "landing-radar-global": { title: "", description: "", badge: "", image: "", imageAlt: "", url: "" },
    "arte-radar-global": { title: "", description: "", badge: "", image: "", imageAlt: "", url: "" },
    "criativo-meta-ads": { title: "", description: "", badge: "", image: "", imageAlt: "", url: "" },
    "pagina-vendas-radar": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "https://radar.rotadomilhao.store/planes" },
    "banner-radar-global": { title: "", description: "", badge: "Trabalho realizado", image: "", imageAlt: "", url: "banner-radar-global.html" },
    "identidade-visual": { title: "", description: "", badge: "", image: "", imageAlt: "", url: "" },
    "redes-sociais": { title: "", description: "", badge: "", image: "", imageAlt: "", url: "" },
    "projeto-digital": { title: "", description: "", badge: "", image: "", imageAlt: "", url: "" }
  }
};

globalThis.SITE_CONFIG = SITE_CONFIG;
