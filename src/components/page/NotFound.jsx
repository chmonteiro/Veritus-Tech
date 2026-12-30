import { solutions } from '../../data/content.js';
import './Page.css';

export default function NotFound() {
  return (
    <div className="container lost">
      <h1 className="section-title">Este cabo não leva a lugar nenhum</h1>
      <p className="section-lead">A página não existe ou mudou de endereço. As soluções estão aqui:</p>
      <ul>
        {solutions.items
          .filter((item) => item.page)
          .map((item) => (
            <li key={item.id}>
              <a className="text-link" href={item.page}>
                {item.short}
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
