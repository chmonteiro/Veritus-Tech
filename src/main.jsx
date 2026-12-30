import React from 'react';
import ReactDOM from 'react-dom/client';
// globals.css vem ANTES do App: é a camada base, e o CSS dos componentes
// (importado dentro de App) precisa vencer os empates de especificidade.
import './styles/globals.css';
import App from './App.jsx';

// Cada página de solução ou guia é um arquivo próprio: quem abre uma não
// baixa o texto das outras.
const pages = import.meta.glob('./data/pages/*.js');
const slug = window.location.pathname.replace(/^\/|\/$|\.html$/g, '');
const load = pages[`./data/pages/${slug}.js`];

async function start() {
  const page = load ? (await load()).default : null;
  const root = document.getElementById('root');
  const app = (
    <React.StrictMode>
      <App page={page} notFound={Boolean(slug) && slug !== 'index' && !page} />
    </React.StrictMode>
  );

  // No site publicado o HTML já vem pronto do build; no `npm run dev`, não.
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
  else ReactDOM.createRoot(root).render(app);
}

start();
