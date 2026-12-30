// Grava um HTML completo por página. Sem isso, buscadores e prévias de link
// recebem um <div> vazio e dependem de rodar o JavaScript para ler o site.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { documents, robots, sitemap } from '../dist-ssr/entry-server.js';

// CSS embutido: são 8 KB, e o texto deixa de esperar por mais um download
const template = readFileSync('dist/index.html', 'utf8').replace(
  /<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/,
  (_, file) => `<style>${readFileSync(`dist/${file}`, 'utf8')}</style>`
);

for (const { file, head, body } of documents) {
  // função no replace: o texto pode conter "$", que teria significado especial
  const html = template
    .replace(/<title>.*<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  writeFileSync(`dist/${file}`, html);
}

writeFileSync('dist/robots.txt', robots);
writeFileSync('dist/sitemap.xml', sitemap);
rmSync('dist-ssr', { recursive: true });
console.log(`${documents.length} páginas pré-renderizadas`);
