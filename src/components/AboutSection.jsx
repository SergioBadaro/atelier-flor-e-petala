import Icon from "./Icon.jsx";
import "./AboutSection.css";

const details = [
  {
    icon: "flower",
    title: "Escolhas com intenção",
    text: "A gente combina cores e texturas para cada flor ter seu lugar.",
  },
  {
    icon: "leaf",
    title: "O frescor vem primeiro",
    text: "Trabalhamos com flores da estação, selecionadas no seu melhor momento.",
  },
  {
    icon: "check",
    title: "Feito por mãos de verdade",
    text: "Do primeiro corte ao laço final, cada detalhe passa pelo ateliê.",
  },
];

function AboutSection() {
  return (
    <section className="about-section page-container" id="atelier">
      <div className="about-photo-column">
        <img
          className="about-photo"
          src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85"
          alt="Flores escolhidas e preparadas com cuidado no ateliê"
          loading="lazy"
        />
        <div className="about-photo-caption">
          <Icon name="flower" size={20} />
          <span>um ateliê feito de afeto</span>
        </div>
      </div>

      <div className="about-content">
        <p className="eyebrow">UM POUCO SOBRE NÓS</p>
        <h2>Florescer também é<br /><em>fazer com carinho.</em></h2>
        <p className="about-intro">
          A Flor &amp; Pétala nasceu de uma mesa cheia de flores e da vontade
          de transformar gestos simples em lembranças bonitas.
        </p>
        <p className="about-copy">
          Hoje, continuamos no mesmo ritmo: escolhemos cada haste com calma,
          criamos arranjos com personalidade e preparamos cada pedido como
          quem entrega um presente para uma amiga.
        </p>
        <div className="about-details">
          {details.map((detail) => (
            <article className="about-detail" key={detail.title}>
              <span className="about-detail-icon"><Icon name={detail.icon} size={17} /></span>
              <span><strong>{detail.title}</strong><small>{detail.text}</small></span>
            </article>
          ))}
        </div>
        <a className="text-link" href="#encomendas">Vamos escolher suas flores <Icon name="arrow" size={16} /></a>
      </div>
    </section>
  );
}

export default AboutSection;
