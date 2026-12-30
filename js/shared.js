const $ = (selector) => document.querySelector(selector);
let d = portfolio,
  en = 0;
const titles = [
    "Perfil|Profile",
    "Experiencia|Experience",
    "Proyectos|Projects",
    "Habilidades|Skills",
    "Formación|Education",
    "Cursos y certificados|Courses & certificates",
  ],
  tr = (s) => s.split("|")[en] || s.split("|")[0],
  esc = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;"),
  t = (s) => esc(tr(s));
const repoOK = (url) =>
  /^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/i.test(url);
