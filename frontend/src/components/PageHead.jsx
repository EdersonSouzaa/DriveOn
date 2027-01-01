import Words from './ui/Words';

export default function PageHead({ title, subtitle, children }) {
  return (
    <header className="page-head">
      <h1 data-reveal="words">
        <Words>{title}</Words>
      </h1>
      <div className="page-head__side">
        <p>{subtitle}</p>
        {children}
      </div>
    </header>
  );
}
