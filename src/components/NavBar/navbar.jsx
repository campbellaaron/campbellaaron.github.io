import { portfolioViews } from "../../portfolioViews";

export default function Navbar({ view }) {
  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Main navigation">
        <a className="wordmark" href={portfolioViews.home.href} aria-label="Aaron Campbell, home">
          <span className="wordmark__mark" aria-hidden="true">ac</span>
          <span>Aaron Campbell</span>
        </a>
        <div className="nav__links">
          {Object.values(portfolioViews).map((item) => (
            <a key={item.href} href={item.href} aria-current={item === view ? "page" : undefined}>
              {item.label}
            </a>
          ))}
          <a href="#about">About</a>
          <a className="nav__contact" href="#contact">Contact <span className="arrow-up-right" aria-hidden="true" /></a>
        </div>
      </nav>
    </header>
  );
}
