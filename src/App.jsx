import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import StickyCta from './components/layout/StickyCta.jsx';
import Consent from './components/layout/Consent.jsx';
import Fiber from './components/fiber/Fiber.jsx';
import Page from './components/page/Page.jsx';
import NotFound from './components/page/NotFound.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Solutions from './components/sections/Solutions.jsx';
import Values from './components/sections/Values.jsx';
import Process from './components/sections/Process.jsx';
import Faq from './components/sections/Faq.jsx';
import Contact from './components/sections/Contact.jsx';

/* A fibra liga os conectores na ordem em que aparecem aqui. Mover uma seção
   refaz o caminho sozinho; cada bloco com conector precisa de
   data-fiber-block (o cabo troca de margem no respiro do fim do bloco). */
function Home() {
  return (
    <>
      <Hero />
      <About />
      <Solutions />
      <Values />
      <Process />
      <Faq />
    </>
  );
}

/** `page` é um arquivo de src/data/pages; sem ela, é a página inicial. */
export default function App({ page, notFound }) {
  return (
    <>
      <Header contactHref={notFound ? '/#contato' : '#contato'} />
      {notFound ? (
        <main>
          <NotFound />
        </main>
      ) : (
        <main className="fiber-root">
          <Fiber />
          {page ? <Page page={page} /> : <Home />}
          <Contact need={page?.need} />
        </main>
      )}
      <Footer />
      {!notFound && <StickyCta />}
      <Consent />
    </>
  );
}
