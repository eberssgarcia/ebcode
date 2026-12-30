let rotation;
let observer;

function setupMotion() {
  clearInterval(rotation);
  const roles = [...document.querySelectorAll(".roles em")];
  let current = 0;
  function showRole() {
    roles.forEach((el, i) => {
      el.classList.toggle("visible", i === current);
      el.setAttribute("aria-hidden", i !== current);
    });
  }
  showRole();
  rotation = setInterval(() => {
    if (
      document.hidden ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    current = (current + 1) % roles.length;
    showRole();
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
}
