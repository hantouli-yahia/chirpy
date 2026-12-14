import "./Header.css";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <h1 className="site-header__title">Chirpy</h1>
        <p className="site-header__tagline">Des pensées courtes, des idées claires.</p>
      </div>
    </header>
  );
}
