const $ = (selector) => document.querySelector(selector);

function translate(value) {
  const [es, en] = value.split("|");
  return document.documentElement.lang === "en" && en ? en : es;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function htmlText(value) {
  return escapeHtml(translate(value));
}

function initControls(render) {
  $("#theme").onclick = () => {
    $("#theme").textContent = document.body.classList.toggle("dark") ? "☀" : "☾";
  };

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    $("#language").ariaLabel = translate("English|Español");
    $("#theme").ariaLabel = translate("Cambiar tema|Switch theme");
    render();
  }

  $("#language").onclick = () => {
    setLanguage(document.documentElement.lang === "es" ? "en" : "es");
  };
  setLanguage(document.documentElement.lang);
}
