function renderTags(tags) {
  const labels = tags.map((tag) => `<span class="tag">${htmlText(tag)}</span>`);
  return `<div class="stack">${labels.join("")}</div>`;
}

function renderExperience({ role, company, client, period, highlights, tags }) {
  const items = highlights.map((line) => {
    const text = htmlText(line).replace(/\d+ ?%/g, '<strong class="metric">$&</strong>');
    return `<li>${text}</li>`;
  });
  const initials = translate(company).slice(0, 2).toUpperCase();
  return `<article>
    <div class="mark" aria-hidden="true">${escapeHtml(initials)}</div>
    <div class="content">
      <div class="row">
        <h3>${htmlText(role)}</h3>
        <time>
          <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="4"/><path d="M3 11h18M8 2v6m8-6v6"/>
          </svg>
          ${htmlText(period)}
        </time>
      </div>
      <div class="company">
        <strong>${htmlText(company)}</strong>
        ${client ? `<span>${htmlText(client)}</span>` : ""}
      </div>
      <ul>${items.join("")}</ul>
      ${renderTags(tags)}
    </div>
  </article>`;
}

function renderProject({ title, description, tags, graphic, repository, linkLabel }) {
  const hasRepo = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/i.test(repository);
  const url = hasRepo
    ? repository
    : `https://github.com/${encodeURIComponent(profile.github)}?tab=repositories`;
  const label = hasRepo
    ? linkLabel || "Ver proyecto en GitHub|View project on GitHub"
    : "Mis repositorios en GitHub|My GitHub repositories";
  const image = escapeHtml(graphic);
  return `<article>
    <div class="art" data-graphic="${image}">
      <img src="assets/projects/${image}.svg" width="360" height="170" alt="">
    </div>
    <div class="content">
      <h3>${htmlText(title)}</h3>
      <p>${htmlText(description)}</p>
      ${renderTags(tags)}
      <a class="repo" target="_blank" rel="noopener noreferrer" href="${escapeHtml(url)}">
        ${icon("code")}${htmlText(label)}${icon("arrow")}
      </a>
    </div>
  </article>`;
}

function renderSkill({ title, icon, tags }) {
  const count = String(tags.length).padStart(2, "0");
  return `<article>
    <div class="content">
      <div class="row">
        ${symbol(icon)}
        <small>${count} ${htmlText("APTITUDES|SKILLS")}</small>
      </div>
      <h3>${htmlText(title)}</h3>
      ${renderTags(tags)}
    </div>
  </article>`;
}

function renderEducation({ title, institution, period, icon }) {
  return `<article>
    ${symbol(icon)}
    <div class="content">
      <div class="row"><h3>${htmlText(title)}</h3><time>${htmlText(period)}</time></div>
      <em>${htmlText(institution)}</em>
    </div>
  </article>`;
}

function renderCredential({ type, title, subtitle }) {
  const course = type === "course";
  return `<article>
    ${symbol(course ? "book" : "certificate")}
    <div class="content">
      <small>${htmlText(course ? "Curso|Course" : "Certificación|Certification")}</small>
      <h3>${htmlText(title)}</h3>
      ${subtitle ? `<em>${htmlText(subtitle)}</em>` : ""}
    </div>
  </article>`;
}
