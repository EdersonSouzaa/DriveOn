export default function PageHead({ title, subtitle, children }) {
  return (
    <header className="page-head">
      <h1>{title}</h1>
      <div className="page-head__side">
        <p>{subtitle}</p>
        {children}
      </div>
    </header>
  );
}
