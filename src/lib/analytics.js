/* Google Analytics 4. Só existe quando VITE_GA_ID está configurada na Vercel
   e só carrega depois do "Aceitar" (LGPD). */
export const gaId = import.meta.env.VITE_GA_ID;

const methods = [
  ['https://wa.me/', 'whatsapp'],
  ['tel:', 'telefone'],
  ['mailto:', 'email'],
];

export function startAnalytics() {
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments); // o gtag exige o objeto arguments, não um array
  }
  gtag('js', new Date());
  gtag('config', gaId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.append(script);

  // Um ouvinte só: qualquer link de contato, em qualquer página, é uma conversão
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    const match = link && methods.find(([prefix]) => link.href.startsWith(prefix));
    if (!match) return;
    gtag('event', 'generate_lead', {
      method: match[1],
      origem: link.classList.contains('order__send') ? 'formulario' : 'botao',
      texto: link.textContent.trim().slice(0, 60),
    });
  });
}
