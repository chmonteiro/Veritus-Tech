/* Marcação mínima dos textos de src/data/pages: **negrito**, `código` e
   [link](endereço). Cada alternativa abaixo é um grupo do split. */
const marks = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/;

export default function RichText({ children }) {
  return children.split(marks).map((part, index) => {
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = link[2].startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' };
      return (
        <a key={index} href={link[2]} {...external}>
          {link[1]}
        </a>
      );
    }
    return part;
  });
}
