import { responsive } from '../../lib/image.js';
import Port from './Port.jsx';
import './Scene.css';

/**
 * Palco de uma solução: painel, objeto e os dois conectores.
 * `side` é a coluna no desktop (left | right | wide). No celular o cabo
 * atravessa o palco de um lado ao outro; `flip` inverte esse sentido.
 * `start` marca a cena onde o cabo nasce: ela só tem o conector de saída, e a
 * imagem carrega na hora porque está no topo da página.
 */
export default function Scene({ image, side = 'wide', flip = false, start = false, className = '', children }) {
  // No topo a altura é limitada a 460px (Page.css): imagem em pé ocupa menos largura
  const sizes = start
    ? `min(92vw, ${Math.round(Math.min(460, (460 * image?.width) / image?.height))}px)`
    : `(min-width: 1024px) ${side === 'wide' ? '900px' : '50vw'}, 92vw`;

  return (
    <div className={`scene scene--${side} ${flip ? 'scene--flip' : ''} ${className}`} data-fiber-scene>
      <div className="scene__stage" />
      {image && (
        <img
          {...responsive(image, sizes)}
          className="scene__object"
          {...(start ? { fetchpriority: 'high' } : { loading: 'lazy', decoding: 'async' })}
        />
      )}
      {children}
      {!start && <Port className="port--in" />}
      <Port className="port--out" />
    </div>
  );
}
