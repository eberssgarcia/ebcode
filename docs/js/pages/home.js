// Los identificadores conservan los enlaces compartidos aunque cambie el orden.
const sections = [
  {
    id: "s1",
    title: "Experiencia|Experience",
    items: experience,
    render: renderExperience,
    layout: "timeline",
  },
  {
    id: "s2",
    title: "Proyectos|Projects",
    items: projects,
    render: renderProject,
    className: "projects",
  },
  {
    id: "s3",
    title: "Habilidades|Skills",
    items: skills,
    render: renderSkill,
    className: "skills",
  },
  {
    id: "s4",
    title: "Formación|Education",
    items: education,
    render: renderEducation,
    className: "education",
  },
  {
    id: "s5",
    title: "Cursos y certificados|Courses & certificates",
    items: credentials,
    render: renderCredential,
    className: "credentials",
  },
];

function renderProfile() {
  const { name, role, city, bio, email, github, linkedin } = profile;
  const fields = {
    name,
    role,
    email,
    city: translate(city).toUpperCase(),
    bio: translate(bio),
    year: new Date().getFullYear(),
  };
  const links = {
    email: "mailto:" + email,
    git: "https://github.com/" + github,
    li: "https://www.linkedin.com/in/" + linkedin + "/",
  };
  document.querySelectorAll("[data-field]").forEach((el) => {
    el.textContent = fields[el.dataset.field];
  });
  document.querySelectorAll("[data-label]").forEach((el) => {
    el.textContent = translate(el.dataset.label);
  });
  document.querySelectorAll("[data-link]").forEach((el) => {
    el.href = links[el.dataset.link];
  });
  $(".print-contact").textContent = [email, links.git, links.li].join(" · ");
  $("#menu").ariaLabel = translate("Menú|Menu");
  $("#top").ariaLabel = translate("Volver arriba|Back to top");
  $("#language").textContent = translate("SPN|ENG");
  $("#pdf").title = translate("Descargar CV en PDF (español)|Download CV as PDF (Spanish)");
}

function renderSections() {
  const visible = sections.filter(({ items }) => items.length);
  const links = [...visible, { id: "contact", title: "Contacto|Contact" }];
  $("nav").innerHTML = links
    .map(({ id, title }) => `<a href="#${id}">${htmlText(title)}</a>`)
    .join("");

  const number = (index) => String(index + 1).padStart(2, "0");
  $("#sections").innerHTML = visible
    .map(({ id, className = "", title, items, render, layout = "cards" }, index) =>
      `<section id="${id}" class="${className}">
        <h2><small>${number(index)} /</small>${htmlText(title)}</h2>
        <div class="${layout}">${items.map(render).join("")}</div>
      </section>`,
    )
    .join("");
  $("#contact-number").textContent = number(visible.length);
}

initNavigation();
initTools();
initControls(() => {
  renderProfile();
  renderSections();
  updateToolsButton();
  setupMotion();
  syncHeader();
});
