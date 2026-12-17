import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";

test("i18n dictionaries have identical keys in en/pt/es", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length >= 40);
  for (const lang of ["en", "pt", "es"] as const)
    for (const k of en) assert.ok((I18N[lang] as Record<string, string>)[k].length > 0, `${lang}.${k}`);
});

test("page has selector, localStorage, English default and all dictionaries", () => {
  const html = paginaHtml();
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
    "localStorage", "ara1285-lang", 'lang="en"', "Gestor de Projetos Comerciais",
    "Gestor de Proyectos Comerciales", "Commercial Project Manager"])
    assert.ok(html.includes(needle), needle);
});

test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png"])
      assert.ok(txt.includes(link), `${f} -> ${link}`);
  }
});
