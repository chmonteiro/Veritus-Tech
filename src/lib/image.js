/** Props de <img> com as versões menores que existem em public/img
    (nome-400.webp, -560 e -720), para o celular não baixar a grande. */
export const responsive = ({ src, width, height, alt }, sizes) => ({
  src,
  width,
  height,
  alt,
  sizes,
  srcSet: [400, 560, 720]
    .filter((w) => w < width * 0.9)
    .map((w) => `${src.replace('.webp', `-${w}.webp`)} ${w}w`)
    .concat(`${src} ${width}w`)
    .join(', '),
});
