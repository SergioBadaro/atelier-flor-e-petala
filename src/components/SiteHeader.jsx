import { useState } from "react";
import Icon from "./Icon.jsx";
import "./SiteHeader.css";

function SiteHeader({ itemCount, onOpenCart }) {
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  function closeMenu() {
    setMenuIsOpen(false);
  }

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Flor & Pétala, início" onClick={closeMenu}>
        <span className="brand-mark"><Icon name="flower" size={26} /></span>
        <span className="brand-copy">
          <strong>flor &amp; pétala</strong>
          <small>atelier floral</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuIsOpen ? "Fechar navegação" : "Abrir navegação"}
        aria-expanded={menuIsOpen}
        onClick={() => setMenuIsOpen((open) => !open)}
      >
        <Icon name={menuIsOpen ? "close" : "menu"} />
      </button>

      <nav className={`site-nav${menuIsOpen ? " is-open" : ""}`} aria-label="Navegação principal">
        <a href="#atelier" onClick={closeMenu}>O ateliê</a>
        <a href="#flores" onClick={closeMenu}>Flores &amp; plantas</a>
        <a href="#encomendas" onClick={closeMenu}>Encomendas</a>
        <a href="#visite" onClick={closeMenu}>Visite-nos</a>
      </nav>

      <button className="header-order" type="button" onClick={onOpenCart}>
        <span>Meu pedido</span>
        <span className="header-order-count">{itemCount}</span>
        <Icon name="arrow" size={16} />
      </button>
    </header>
  );
}

export default SiteHeader;
