const fs = require("fs");
const vm = require("vm");
const path = require("path");

const root = __dirname;
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const privacy = fs.readFileSync(path.join(root, "privacidade.html"), "utf8");
const css = fs.readFileSync(path.join(root, "css", "styles.css"), "utf8");

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

const ids = ["topo", "sobre", "servicos", "portfolio", "criatividade", "processo", "diferenciais", "depoimentos", "contato", "formulario"];
ids.forEach((id) => {
  if (!html.includes(`id="${id}"`)) fail("Seção ausente: " + id);
});

["fullBody", "halfBody1", "halfBody2"].forEach((slot) => {
  if (!html.includes(`data-photo="${slot}"`)) fail("Foto ausente: " + slot);
});

[
  "Marketing digital que transforma sua presença em",
  "Conheça meus serviços",
  "Fale comigo",
  "Criatividade com estratégia.",
  "Saiba mais",
  "Ver projeto",
  "Beleza que atrai. Estratégia que conecta.",
  "Por que trabalhar comigo?",
  "Seu próximo projeto digital começa aqui.",
  "Quero um orçamento",
  "Conversar pelo WhatsApp",
  "Nenhuma mensagem será transmitida"
].forEach((text) => {
  if (!html.includes(text)) fail("Texto ausente: " + text);
});

if (/wa\.me\/\d/.test(html)) fail("WhatsApp inventado no HTML");
if (/lorem ipsum/i.test(html)) fail("Texto provisório genérico");
if (!privacy.includes("Política de privacidade")) fail("Política ausente");
if (!css.includes("prefers-reduced-motion")) fail("Movimento reduzido ausente");
if (!css.includes("#182b4a") || !css.includes("#d7ac52") || !css.includes("#f5f0e7")) fail("Paleta incompleta");

const sandbox = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "js", "config.js"), "utf8"), sandbox);
const config = sandbox.SITE_CONFIG;
if (!config || config.agencyName !== "LUMORA DIGITAL") fail("Nome da agência incorreto");
if (config.contact.email !== "Lorynbegui@gmail.com") fail("E-mail incorreto");
if (config.contact.whatsapp !== "5541992746873") fail("WhatsApp incorreto");
if (config.form.endpoint !== "https://formsubmit.co/Lorynbegui@gmail.com") fail("Endpoint do formulário incorreto");
["fullBody", "halfBody1", "halfBody2"].forEach((slot) => {
  const src = config.photos[slot] && config.photos[slot].src;
  if (!src || !fs.existsSync(path.join(root, src))) fail("Foto ausente no disco: " + slot);
});
["Portfólios", "Pressel", "Copys", "Gestora de tráfego", "data-contact-cta=\"whatsapp\"", "data-contact-cta=\"email\""].forEach((text) => {
  if (!html.includes(text)) fail("Trecho ausente: " + text);
});

const anchors = ["#sobre", "#servicos", "#portfolio", "#processo", "#contato"];
anchors.forEach((href) => {
  if (!html.includes(`href="${href}"`)) fail("Link ausente: " + href);
});

if (!process.exitCode) console.log("Verificação estrutural ok");
