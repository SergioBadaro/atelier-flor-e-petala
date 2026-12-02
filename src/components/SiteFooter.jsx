import Icon from "./Icon.jsx";
import "./SiteFooter.css";

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-container">
        <div className="footer-brand">
          <a className="brand" href="#inicio">
            <span className="brand-mark"><Icon name="flower" size={26} /></span>
            <span className="brand-copy"><strong>flor &amp; pétala</strong><small>atelier floral</small></span>
          </a>
          <p>Um jeito bonito de dizer<br />“eu pensei em você”.</p>
        </div>
        <div className="footer-column">
          <strong>Explore</strong>
          <a href="#atelier">O ateliê</a>
          <a href="#flores">Flores &amp; plantas</a>
          <a href="#encomendas">Encomendas</a>
        </div>
        <div className="footer-column">
          <strong>Estamos por aqui</strong>
          <span>São Paulo, SP</span>
          <span>Seg a sáb, das 9h às 18h</span>
          <a href="#visite">Conversar sobre uma entrega</a>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <span>© 2026 Flor &amp; Pétala. Feito à mão, com carinho.</span>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram da Flor & Pétala">
          <Icon name="instagram" size={17} />
          Acompanhe o ateliê
        </a>
      </div>
    </footer>
  );
}

export default SiteFooter;
