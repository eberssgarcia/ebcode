let rotation;
let observer;
function setup() {
  const roles = [...document.querySelectorAll(".roles em")];
  let current = 0;
  rotation = setInterval(() => {
    if (
      document.hidden ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    current = (current + 1) % roles.length;
    roles.forEach((el, i) => {
      el.classList.toggle("visible", i === current);
      el.setAttribute("aria-hidden", i !== current);
    });
  }, 4000);
  observer?.disconnect();
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            if (e.boundingClientRect.top > 90) e.target.classList.add("arrive");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.04 },
    );
    document
      .querySelectorAll("article,section h2")
      .forEach((x) => observer.observe(x));
  }
  syncHeader();
}
function syncHeader() {
  document.body.classList.toggle("scrolled", scrollY > 12);
  $("header").style.setProperty(
    "--progress",
    (100 * scrollY) /
      Math.max(1, document.documentElement.scrollHeight - innerHeight) +
      "%",
  );
  const id = [...document.querySelectorAll("section")]
    .filter((x) => x.getBoundingClientRect().top < innerHeight * 0.38)
    .pop()?.id;
  document
    .querySelectorAll("nav a")
    .forEach((x) =>
      x.classList.toggle(
        "active",
        x.hash ===
          "#" +
            (scrollY + innerHeight >= document.documentElement.scrollHeight - 2
              ? "contact"
              : id),
      ),
    );
}

addEventListener("scroll", syncHeader, { passive: true });
addEventListener("pageshow", syncHeader);
addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("nav")?.classList.remove("open");
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) $("nav")?.classList.remove("open");
});
