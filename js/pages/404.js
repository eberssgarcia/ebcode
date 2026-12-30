document.documentElement.lang = navigator.language.startsWith("en") ? "en" : "es";

initControls(() => {
  const heading = translate("Página no encontrada|Page not found");
  $("#language").textContent = translate("ENG|SPN");
  document.title = `404 · ${heading} | EBCODE`;
  $("h1").textContent = heading;
  $("p").textContent = translate(
    "El enlace puede haber cambiado o la página ya no existe.|The link may have changed or the page no longer exists.",
  );
  $("section a").textContent = translate("← Volver al portafolio|← Back to portfolio");
});
