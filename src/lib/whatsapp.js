import { site } from '../data/content.js';

/** Link do WhatsApp com qualquer mensagem já digitada. */
export const whatsappWith = (message) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Mensagem específica de uma solução: chega dizendo do que se trata. */
export const whatsappAbout = (topic) =>
  whatsappWith(`Olá! Vim pelo site da Veritus Tech e gostaria de falar sobre ${topic}.`);

/** Link padrão (hero, menu e barra fixa do celular). */
export const whatsappLink = whatsappWith(site.whatsappMessage);

/** Props que todo link externo precisa repetir. */
export const externalLink = {
  target: '_blank',
  rel: 'noopener noreferrer',
};
