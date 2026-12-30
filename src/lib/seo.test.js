import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

// Confere o que vai ao ar de verdade: os HTMLs gravados em dist/ pelo build.
const read = (file) => readFileSync(`dist/${file}`, 'utf8');
const files = readdirSync('dist').filter((file) => file.endsWith('.html'));
const pages = files.filter((file) => file !== '404.html').map((file) => ({ file, html: read(file) }));
const pick = (html, regex) => html.match(regex)?.[1];
const fileOf = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

test('cada página tem título, descrição e canonical próprios, e um H1', () => {
  const seen = new Set();
  for (const { file, html } of pages) {
    const title = pick(html, /<title>(.*?)<\/title>/);
    const description = pick(html, /name="description" content="(.*?)"/);
    const canonical = pick(html, /rel="canonical" href="(.*?)"/);
    assert.ok(title.length <= 62, `${file}: título com ${title.length} caracteres`);
    assert.ok(description.length >= 110 && description.length <= 165, `${file}: descrição com ${description.length}`);
    assert.equal(fileOf(new URL(canonical).pathname), file);
    assert.equal(html.match(/<h1[ >]/g).length, 1, `${file}: H1`);
    for (const value of [title, description, canonical]) {
      assert.ok(!seen.has(value), `${file}: repetido "${value}"`);
      seen.add(value);
    }
  }
});

test('os títulos não pulam nível', () => {
  for (const { file, html } of pages) {
    let last = 0;
    for (const [, level] of html.matchAll(/<h([1-6])[ >]/g)) {
      assert.ok(level - last <= 1, `${file}: h${last} seguido de h${level}`);
      last = Number(level);
    }
  }
});

test('nenhum link interno, âncora, imagem ou ícone quebrado', () => {
  for (const { file, html } of [...pages, { file: '404.html', html: read('404.html') }]) {
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      if (!/^[/#]/.test(href)) continue;
      const url = new URL(href, `http://x${file === 'index.html' ? '/' : `/${file.replace('.html', '')}`}`);
      const isFile = /\.\w+$/.test(url.pathname);
      const target = isFile ? url.pathname.slice(1) : fileOf(url.pathname);
      assert.ok(existsSync(`dist/${target}`), `${file} aponta para ${href}`);
      if (url.hash) assert.ok(read(target).includes(`id="${url.hash.slice(1)}"`), `${file}: âncora ${href}`);
    }
    for (const [, srcset] of html.matchAll(/(?:src|srcSet|srcset)="(\/[^"]+)"/g)) {
      for (const src of srcset.split(', ')) assert.ok(existsSync(`dist${src.split(' ')[0]}`), `${file}: ${src}`);
    }
    for (const [tag] of html.matchAll(/<img[^>]*>/g)) assert.match(tag, /alt="/, `${file}: ${tag}`);
  }
});

test('sitemap e robots batem com as páginas publicadas', () => {
  const listed = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => fileOf(new URL(loc).pathname));
  assert.deepEqual(listed.sort(), pages.map((page) => page.file).sort());
  assert.match(read('robots.txt'), /Sitemap: https:\/\/.+\/sitemap\.xml/);
  assert.match(read('404.html'), /content="noindex"/);
});

test('dados estruturados válidos, com todas as referências resolvidas', () => {
  for (const { file, html } of pages) {
    const { '@graph': graph } = JSON.parse(pick(html, /application\/ld\+json">(.*?)<\/script>/));
    const ids = new Set(graph.map((node) => node['@id']));
    JSON.stringify(graph, (key, value) => {
      const isReference = value && typeof value === 'object' && Object.keys(value).join() === '@id';
      if (isReference) assert.ok(ids.has(value['@id']), `${file}: ${value['@id']} não existe`);
      return value;
    });
  }
});

test('ícones do manifesto existem', () => {
  for (const { src } of JSON.parse(read('manifest.webmanifest')).icons) assert.ok(existsSync(`dist${src.split('?')[0]}`), src);
});
