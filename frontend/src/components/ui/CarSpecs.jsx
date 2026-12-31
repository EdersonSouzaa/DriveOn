import Icon from './Icon';

export default function CarSpecs({ car }) {
  return (
    <ul className="specs">
      <li>
        <Icon name="car" size={18} /> {car.categoria}
      </li>
      <li>
        <Icon name="user" size={18} /> {car.lugares}
        <span className="sr-only"> lugares</span>
      </li>
      <li>
        <Icon name="fuel" size={18} /> {car.combustivel}
      </li>
    </ul>
  );
}
