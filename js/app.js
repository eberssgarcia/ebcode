function showState(btn) {
  btn.setAttribute(
    "aria-label",
    t(
      $(".rail").classList.contains("paused")
        ? "Reanudar herramientas|Resume tools"
        : "Pausar herramientas|Pause tools",
    ),
  );
  btn.innerHTML =
    '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="' +
    ($(".rail").classList.contains("paused")
      ? "M5 2l13 8-13 8z"
      : "M4 3h4v14H4zM12 3h4v14h-4z") +
    '"/></svg>';
}

const copy = $(".tools").cloneNode(true);
copy.setAttribute("aria-hidden", "true");
$(".belt").append(copy);
function render() {
  clearInterval(rotation);
  document.documentElement.lang = en ? "en" : "es";
  const [name, role, city, bio, email, git, li] = d[0].map(tr);
  const values = {
    name,
    role,
    city: city.toUpperCase(),
    bio,
    email,
    year: new Date().getFullYear(),
  };
  const links = {
    email: "mailto:" + email,
    git: "https://github.com/" + git,
    li: "https://www.linkedin.com/in/" + li + "/",
  };
  document
    .querySelectorAll("[data-field]")
    .forEach((el) => (el.textContent = values[el.dataset.field]));
  document
    .querySelectorAll("[data-label]")
    .forEach((el) => (el.textContent = tr(el.dataset.label)));
  document
    .querySelectorAll("[data-link]")
    .forEach((el) => (el.href = links[el.dataset.link]));
  $(".print-contact").textContent = [email, links.git, links.li].join(" · ");
  $("#top").ariaLabel = tr("Volver arriba|Back to top");
  $("#language").textContent = en ? "ENG" : "SPN";
  $("#pdf").title = tr("Descargar CV en PDF (español)|Download CV as PDF (Spanish)");
  $("#theme").ariaLabel = tr("Tema|Theme");
  $("nav").innerHTML =
    titles
      .map((v, i) =>
        i && d[i].length ? '<a href="#s' + i + '">' + t(v) + "</a>" : "",
      )
      .join("") +
    '<a href="#contact">' +
    t("Contacto|Contact") +
    "</a>";
  $("#sections").innerHTML = titles
    .map((v, i) =>
      i && d[i].length
        ? `<section id="s${i}"><h2><small>0${i} /</small>${t(v)}</h2><div class="${i == 1 ? "timeline" : "cards"}">${section(i)}</div></section>`
        : "",
    )
    .join("");
  showState($(".rail button"));
  document.querySelectorAll(".roles em").forEach((el, i) => {
    el.classList.toggle("visible", i === 0);
    el.setAttribute("aria-hidden", i !== 0);
  });
  setup();
}
$("#theme").onclick = () => {
  $("#theme").textContent = document.body.classList.toggle("dark") ? "☀" : "☾";
};
$("#language").onclick = () => {
  en = 1 - en;
  render();
};
$("#menu").onclick = () => $("nav").classList.toggle("open");
$("nav").onclick = () => $("nav").classList.remove("open");
$(".rail button").onclick = (e) => {
  $(".rail").classList.toggle("paused");
  showState(e.currentTarget);
};
render();
