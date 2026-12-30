import Port from './Port.jsx';
import './Scene.css';

/**
 * Palco de uma solução: painel, objeto e os dois conectores.
 * `side` é a coluna no desktop (left | right | wide). No celular o cabo
 * atravessa o palco de um lado ao outro; `flip` inverte esse sentido.
 */
export default function Scene({ image, side = 'wide', flip = false, className = '', children }) {
  return (
    <div className={`scene scene--${side} ${flip ? 'scene--flip' : ''} ${className}`} data-fiber-scene>
      <div className="scene__stage" />
      {image && (
        <img
          className="scene__object"
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
        />
      )}
      {children}
      <Port className="port--in" />
      <Port className="port--out" />
    </div>
  );
}
