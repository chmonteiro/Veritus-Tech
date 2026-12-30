import Icon from './Icon.jsx';

export default function CheckList({ items }) {
  return (
    <ul className="checks">
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={20} strokeWidth={2.2} />
          {item}
        </li>
      ))}
    </ul>
  );
}
