export function Header() {
  return (
    <header className="topbar">
      <div>
        <p className="brand-mark">Book Atlas</p>
        <p className="brand-subtitle">Open Library explorer with modular React architecture</p>
      </div>
      <a
        className="topbar-link"
        href="https://openlibrary.org/developers/api"
        target="_blank"
        rel="noreferrer"
      >
        API Reference
      </a>
    </header>
  );
}
