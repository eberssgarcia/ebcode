import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { createContext, runInContext } from "node:vm";

const docs = new URL("../docs/", import.meta.url);
const read = (path) => readFileSync(new URL(path, docs), "utf8");

for (const page of ["index.html", "404.html"]) {
  test(`Los recursos locales de ${page} existen`, () => {
    for (const [, url] of read(page).matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (url.startsWith("#") || url.startsWith("https:")) continue;
      const path = url.replace(/^\/ebcode\//, "");
      assert.ok(existsSync(new URL(path, docs)), url);
      if (path.endsWith(".css")) {
        for (const [, asset] of read(path).matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
          assert.ok(existsSync(new URL(asset, new URL(path, docs))), asset);
        }
      }
    }
  });
}

function loadPortfolio(lang) {
  const document = { documentElement: { lang } };
  const context = createContext({ document });
  for (const [, path] of read("index.html").matchAll(/<script defer src="([^"]+)"/g)) {
    if (path.startsWith("js/pages/")) continue;
    runInContext(read(path), context, { filename: path });
  }
  return runInContext("({ projects, renderProject, profile })", context);
}

for (const [lang, name] of [["es", "español"], ["en", "inglés"]]) {
  test(`Cada proyecto conserva su enlace, texto e imagen en ${name}`, () => {
    const { projects, renderProject, profile } = loadPortfolio(lang);
    const agent = "https://github.com/eberssgarcia/ia-agent-automation-services";
    assert.equal(projects.filter((p) => p.repository === agent).length, 1);
    for (const project of projects) {
      const html = renderProject(project);
      const url = project.repository || `https://github.com/${profile.github}?tab=repositories`;
      assert.ok(html.includes(`href="${url}"`), project.title);
      assert.doesNotMatch(html, /undefined|\[object Object\]|\|/);
      const image = `assets/projects/${project.graphic}.svg`;
      assert.ok(html.includes(`src="${image}"`) && existsSync(new URL(image, docs)), image);
      if (project.repository === agent) {
        assert.match(html, lang === "es" ? /Agente de IA/ : /AI agent/);
      }
    }
  });
}
