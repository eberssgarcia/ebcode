function section(n) {
  return d[n]
    .map((r, j) => {
      const [a, b, c, e, f] = r.map(t),
        tags = f
          ? f
              .split(",")
              .map((x) => '<span class="tag">' + x.trim() + "</span>")
              .join("")
          : "";
      const details =
        (n === 1 && e
          ? "<ul>" +
            e
              .split("\n")
              .filter(Boolean)
              .map(
                (line) =>
                  "<li>" +
                  line.replace(/30 ?%/g, '<strong class="metric">$&</strong>') +
                  "</li>",
              )
              .join("") +
            "</ul>"
          : e
            ? "<p>" + e + "</p>"
            : "") +
        '<div class="stack">' +
        tags +
        "</div>";
      const title =
        '<div class="row"><h3>' +
        a +
        "</h3>" +
        (c ? "<time>" + c + "</time>" : "") +
        "</div>";
      const org = b ? "<em>" + b + "</em>" : "";
      let body = title + org + details,
        lead = "";
      if (n === 1) {
        const [company, ...rest] = b.split(" · ");
        lead =
          '<div class="mark" aria-hidden="true">' +
          esc(tr(r[1]).split(" · ")[0].slice(0, 2).toUpperCase()) +
          "</div>";
        body =
          '<div class="row"><h3>' +
          a +
          '</h3><time><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="5" width="18" height="16" rx="4"/><path d="M3 11h18M8 2v6m8-6v6"/></svg>' +
          c +
          '</time></div><div class="company"><strong>' +
          company +
          "</strong>" +
          (rest.length ? "<span>" + rest.join(" · ") + "</span>" : "") +
          "</div>" +
          details;
      }
      if (n === 2) {
        lead = visual(j);
        const url = repoOK(r[5])
          ? r[5]
          : "https://github.com/" +
            encodeURIComponent(d[0][5]) +
            "?tab=repositories";
        const label = !repoOK(r[5])
          ? "Mis repositorios en GitHub|My GitHub repositories"
          : url.endsWith("/front-testing-saucedemo")
            ? "Ejemplo en GitHub · Playwright|GitHub example · Playwright"
            : "Ver proyecto en GitHub|View project on GitHub";
        body +=
          '<a class="repo" target="_blank" rel="noopener noreferrer" href="' +
          url +
          '">' +
          icon(0) +
          t(label) +
          icon(9) +
          "</a>";
      }
      if (n === 3)
        body =
          '<div class="row">' +
          symbol(j % 6) +
          "<small>" +
          String(f ? f.split(",").length : 0).padStart(2, "0") +
          " " +
          t("APTITUDES|SKILLS") +
          "</small></div>" +
          title +
          org +
          details;
      if (n === 4) lead = symbol(j === 2 ? 8 : 6);
      if (n === 5) {
        const course = /^(Curso|Course)$/i.test(b);
        lead = symbol(course ? 8 : 7);
        body =
          "<small>" +
          t(course ? "Curso|Course" : "Certificación|Certification") +
          "</small>" +
          title +
          (course ? "" : org) +
          details;
      }
      return (
        "<article>" + lead + '<div class="content">' + body + "</div></article>"
      );
    })
    .join("");
}
