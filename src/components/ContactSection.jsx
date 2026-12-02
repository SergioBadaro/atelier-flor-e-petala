import { useState } from "react";
import Icon from "./Icon.jsx";
import "./ContactSection.css";

const orderTypes = [
  "Quero um buquê para presentear",
  "Quero um arranjo para minha casa",
  "Quero encomendar algo personalizado",
  "Quero saber sobre entregas",
];

function ContactSection() {
  const [formSent, setFormSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const orderType = formData.get("orderType");
    const details = formData.get("details");
    const message = [
      "Olá, Flor & Pétala! Vim pelo site e gostaria de conversar sobre flores.",
      `Meu nome: ${name}`,
      `WhatsApp: ${phone}`,
      `Meu interesse: ${orderType}`,
      details ? `Um pouquinho mais: ${details}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setFormSent(true);
    event.currentTarget.reset();
  }

  return (
    <section className="contact-section" id="encomendas">
      <div className="contact-inner page-container">
        <div className="contact-copy" id="visite">
          <p className="eyebrow">ENCOMENDAS &amp; CONVERSAS</p>
          <h2>Um pedido especial<br />começa com um <em>oi.</em></h2>
          <p className="contact-intro">
            Conte para a gente o que você está imaginando. Vamos escolher
            flores, cores e detalhes juntinhas.
          </p>

          <div className="contact-info">
            <div className="contact-info-item">
              <span className="contact-info-icon"><Icon name="location" size={18} /></span>
              <span><strong>Nosso ateliê</strong><small>São Paulo, SP · entregas sob consulta</small></span>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon"><Icon name="clock" size={18} /></span>
              <span><strong>Horário de atendimento</strong><small>Segunda a sábado, das 9h às 18h</small></span>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon"><Icon name="flower" size={18} /></span>
              <span><strong>Feito especialmente para você</strong><small>Encomendas personalizadas com antecedência</small></span>
            </div>
          </div>
          <p className="contact-footnote">Ao enviar, você continua a conversa direto pelo WhatsApp.</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span className="form-heading-icon"><Icon name="flower" size={20} /></span>
            <div><strong>Vamos conversar?</strong><small>Deixe seus detalhes e a gente te responde com carinho.</small></div>
          </div>
          <label>
            Seu nome
            <input name="name" type="text" placeholder="Como podemos te chamar?" autoComplete="name" required />
          </label>
          <label>
            Seu WhatsApp
            <input name="phone" type="tel" placeholder="(11) 99999-9999" autoComplete="tel" required />
          </label>
          <label>
            O que você está procurando?
            <select name="orderType" defaultValue={orderTypes[0]}>
              {orderTypes.map((orderType) => <option key={orderType}>{orderType}</option>)}
            </select>
          </label>
          <label>
            Mais algum detalhe? <span className="optional-label">opcional</span>
            <textarea name="details" rows="3" placeholder="Uma ocasião, uma cor ou uma ideia especial..." />
          </label>
          <button className="button button-primary contact-submit" type="submit">
            Conversar pelo WhatsApp <Icon name="arrow" size={17} />
          </button>
          {formSent && <p className="form-feedback" role="status">Prontinho — sua mensagem foi preparada no WhatsApp.</p>}
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
