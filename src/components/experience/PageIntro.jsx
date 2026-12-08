export default function PageIntro({ label, title, description, children }) {
  return (
    <header className="page-intro terrain-shell">
      <p className="display-kicker">{label}</p>
      <h1>{title}</h1>
      {description && <p className="page-lede">{description}</p>}
      {children}
    </header>
  );
}
