import "./Header.css";

interface HeaderProps {
  followedCount: number;
}

export function Header({ followedCount }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <h1 className="site-header__title">Chirpy</h1>
          <p className="site-header__tagline">
            Des pensées courtes, des idées claires.
          </p>
        </div>
        <p className="site-header__following">
          Vous suivez {followedCount} {followedCount <= 1 ? "compte" : "comptes"}
        </p>
      </div>
    </header>
  );
}
