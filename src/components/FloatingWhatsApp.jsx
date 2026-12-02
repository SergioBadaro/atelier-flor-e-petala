import Icon from "./Icon.jsx";
import "./FloatingWhatsApp.css";

function FloatingWhatsApp() {
  const message = encodeURIComponent("Olá, Flor & Pétala! Vim pelo site e gostaria de conversar sobre flores.");

  return (
    <a
      className="floating-whatsapp"
      href={`https://wa.me/?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar com a Flor & Pétala pelo WhatsApp"
    >
      <Icon name="chat" size={19} />
      <span>Fale com a gente</span>
      <Icon name="arrow" size={15} />
    </a>
  );
}

export default FloatingWhatsApp;
