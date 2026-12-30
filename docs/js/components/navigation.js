function syncHeader() {
  const height = document.documentElement.scrollHeight - innerHeight;
  const progress = (100 * scrollY) / Math.max(1, height);
  document.body.classList.toggle("scrolled", scrollY > 12);
  $("header").style.setProperty("--progress", progress + "%");

  const current = [...document.querySelectorAll("section")]
    .filter((section) => section.getBoundingClientRect().top < innerHeight * 0.38)
    .pop();
  const active = scrollY >= height - 2 ? "contact" : current?.id;
  document.querySelectorAll("nav a").forEach((link) => {
    link.classList.toggle("active", link.hash === "#" + active);
  });
}

function initNavigation() {
  const menu = $("#menu");
  const nav = $("nav");

  function setOpen(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  }

  menu.onclick = () => setOpen(!nav.classList.contains("open"));
  nav.onclick = () => setOpen(false);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("header")) setOpen(false);
  });
  addEventListener("scroll", syncHeader, { passive: true });
  addEventListener("resize", syncHeader);
  addEventListener("pageshow", syncHeader);
}
