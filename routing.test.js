import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";

const server = await createServer({ server: { middlewareMode: true, ws: false, hmr: false, watch: null } });
after(() => server.close());
const { default: App } = await server.ssrLoadModule("/src/App.jsx");
for (const [url, expected, absent] of [
  ["/", "Марс"], ["/?type=gas", "Юпитер", "Марс"],
  ["/?type=rock", "Земля", "Сатурн"], ["/?type=no", "Такого типа нет"],
  ["/planets/mars", "Олимп"], ["/practice", "Проверь прогноз"],
  ["/planets/pluto", "Планеты нет"], ["/pluto", "Страница не найдена"],
]) {
  test(url, () => {
    const html = renderToStaticMarkup(h(MemoryRouter, { initialEntries: [url] }, h(App)));
    assert.ok(html.includes(expected));
    if (absent) assert.ok(!html.includes(absent));
  });
}
