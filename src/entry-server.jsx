import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { home } from './data/content.js';
import { renderHead, renderRobots, renderSitemap } from './lib/seo.js';

const files = import.meta.glob('./data/pages/*.js', { eager: true });
const pages = Object.entries(files).map(([file, module]) => ({
  ...module.default,
  file: `${file.split('/').pop().replace('.js', '')}.html`,
}));
const notFound = {
  title: 'Página não encontrada | Veritus Tech',
  description: 'O endereço não existe ou mudou de lugar.',
  noindex: true,
  file: '404.html',
};

const html = (props) =>
  renderToString(
    <React.StrictMode>
      <App {...props} />
    </React.StrictMode>
  );

/** Tudo o que o build precisa gravar, usado por scripts/prerender.js. */
export const documents = [
  { file: 'index.html', head: renderHead(home), body: html({}) },
  ...pages.map((page) => ({ file: page.file, head: renderHead(page), body: html({ page }) })),
  { file: '404.html', head: renderHead(notFound), body: html({ notFound: true }) },
];
export const robots = renderRobots();
export const sitemap = renderSitemap([home, ...pages]);
