import { servicePages } from '../../data/content.js';
import './Page.css';

export default function NotFound() {
  return (
    <div className="container lost">
      <h1 className="section-title">Este cabo não leva a lugar nenhum</h1>
      <p className="section-lead">A página não existe ou mudou de endereço. As soluções estão aqui:</p>
      <ul>
        {servicePages.map((item) => (
          <li key={item.page}>
            <a className="text-link" href={item.page}>
              {item.short || item.name}
            </a>
          </li>
        ))}
      </ul>
      <a href="/" className="btn btn--secondary">
        Voltar ao início
      </a>
    </div>
  );
}
