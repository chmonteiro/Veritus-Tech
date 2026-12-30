import { guides, solutions } from '../../data/content.js';
import { whatsappAbout, externalLink } from '../../lib/whatsapp.js';
import { WhatsAppIcon } from '../ui/Icon.jsx';
import RichText from '../ui/RichText.jsx';
import Scene from '../fiber/Scene.jsx';
import SitePreview from '../sections/SitePreview.jsx';
import Process from '../sections/Process.jsx';
import Faq from '../sections/Faq.jsx';
import './Page.css';

const labels = Object.fromEntries([
  ...solutions.items.filter((item) => item.page).map((item) => [item.page, item.name]),
  ...guides.map((guide) => [guide.href, guide.label]),
]);

const anchor = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Página de solução ou guia. O conteúdo vem de src/data/pages. */
export default function Page({ page }) {
  const isGuide = page.type === 'guide';

  return (
    <>
      <section className="intro" data-fiber-block>
        <div className="container intro__inner">
          <div className="intro__text">
            <nav className="crumbs" aria-label="Você está aqui">
              <ol>
                <li>
                  <a href="/">Início</a>
                </li>
                <li aria-current="page">{page.crumb}</li>
              </ol>
            </nav>
            <h1>{page.h1}</h1>
            <p className="intro__lead">{page.lead}</p>
            <div className="intro__actions">
              <a {...externalLink} href={whatsappAbout(page.topic)} className="btn btn--primary btn--lg">
                <WhatsAppIcon size={19} />
                {page.cta}
              </a>
              <a href="#conteudo" className="btn btn--secondary btn--lg">
                {isGuide ? 'Ler o guia' : 'Entender primeiro'}
              </a>
            </div>
          </div>
          <Scene image={page.image} side="right" start className="intro__scene">
            {!page.image && <SitePreview />}
          </Scene>
        </div>
      </section>

      <article className="article" id="conteudo">
        <div className="container article__inner">
          <nav className="article__index" aria-label="Nesta página">
            <p>Nesta página</p>
            <ol>
              {page.sections.map((section) => (
                <li key={section.title}>
                  <a href={`#${anchor(section.title)}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="article__body">
            {page.sections.map((section) => (
              <section key={section.title} id={anchor(section.title)}>
                <h2>{section.title}</h2>
                {section.body.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </section>
            ))}
            {isGuide && (
              <p className="article__date">
                Atualizado em{' '}
                <time dateTime={page.updated}>{page.updated.split('-').reverse().join('/')}</time>
              </p>
            )}
          </div>
        </div>
      </article>

      {!isGuide && <Process />}

      <Faq title="Dúvidas frequentes" lead="Não achou a sua? Pergunte pelo WhatsApp, sem compromisso." items={page.faq} />

      <nav className="related" aria-label="Continue por aqui">
        <div className="container">
          <p className="related__title">Continue por aqui</p>
          <ul>
            {page.related.map((path) => (
              <li key={path}>
                <a href={path}>{labels[path]}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

function Block({ block }) {
  if (typeof block === 'string') {
    return (
      <p>
        <RichText>{block}</RichText>
      </p>
    );
  }

  if (block.list) {
    return (
      <ul>
        {block.list.map((item) => (
          <li key={item}>
            <RichText>{item}</RichText>
          </li>
        ))}
      </ul>
    );
  }

  if (block.steps) {
    return (
      <ol className="steps">
        {block.steps.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>
              <RichText>{text}</RichText>
            </p>
          </li>
        ))}
      </ol>
    );
  }

  /* No celular cada linha vira um cartão: data-label repete o cabeçalho */
  const { head, rows } = block.table;
  return (
    <table>
      <thead>
        <tr>
          {head.map((cell) => (
            <th key={cell} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...cells]) => (
          <tr key={first}>
            <th scope="row">{first}</th>
            {cells.map((cell, index) => (
              <td key={index} data-label={head[index + 1]}>
                <RichText>{cell}</RichText>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
