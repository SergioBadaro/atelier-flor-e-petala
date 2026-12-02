import Icon from "./Icon.jsx";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero page-container" id="inicio">
      <div className="hero-content">
        <span className="offer-pill">
          <Icon name="flower" size={15} />
          Flores frescas, escolhidas toda manhã
        </span>
        <h1>
          Um jeito bonito<br />
          de dizer <em>eu pensei<br className="hero-break" /> em você.</em>
        </h1>
        <p className="hero-description">
          Buquês autorais e flores da estação, preparados à mão no nosso
          pequeno ateliê. Para celebrar alguém especial — ou simplesmente
          alegrar o seu dia.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#flores">
            Encontrar minhas flores <Icon name="arrow" size={17} />
          </a>
          <a className="button button-outline" href="#atelier">Conheça o ateliê</a>
        </div>
        <div className="hero-facts" aria-label="Nosso jeito de cuidar">
          <div><strong>100%</strong><span>feito à mão</span></div>
          <span className="hero-facts-divider" />
          <div><strong>Todo dia</strong><span>flores fresquinhas</span></div>
          <span className="hero-facts-divider" />
          <div><strong>Com afeto</strong><span>do ateliê até você</span></div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-photo-frame">
          <img
            className="hero-photo"
            src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1300&q=90"
            alt="Flor rosa em destaque, delicada e iluminada por um fundo claro"
          />
        </div>
        <div className="hero-note">
          <span className="hero-note-icon"><Icon name="leaf" size={19} /></span>
          <span><strong>Flores da estação</strong><small>Escolhidas com intenção</small></span>
        </div>
        <span className="hero-photo-caption">Um pequeno gesto. Um dia mais bonito.</span>
      </div>
    </section>
  );
}

export default HeroSection;
