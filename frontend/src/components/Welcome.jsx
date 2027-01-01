import Icon from './ui/Icon';
import Photo from './ui/Photo';
import Words from './ui/Words';

// Abertura dos painéis: saudação e números sobre o azul da marca, fotografia em curva à direita.
export default function Welcome({ title, subtitle, photo, metrics }) {
  return (
    <section className="welcome on-dark">
      <div className="welcome__text">
        <h1 data-reveal="words">
          <Words>{title}</Words>
        </h1>
        <p className="lead">{subtitle}</p>
      </div>

      <div className="welcome__photo">
        <Photo {...photo} eager sizes="(min-width: 60rem) 52vw, 100vw" />
      </div>

      <dl className="metrics">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <dt>
              <Icon name={metric.icon} />
              {metric.label}
            </dt>
            <dd>{metric.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
