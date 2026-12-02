import Icon from "./Icon.jsx";
import "./TrustBar.css";

const promises = [
  { icon: "flower", title: "Feitas à mão", detail: "Cada arranjo é único" },
  { icon: "leaf", title: "Flores frescas", detail: "Selecionadas diariamente" },
  { icon: "check", title: "Entrega cuidadosa", detail: "Do ateliê até sua porta" },
];

function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Nosso cuidado em cada pedido">
      <div className="trust-bar-inner">
        {promises.map((promise) => (
          <div className="trust-item" key={promise.title}>
            <Icon name={promise.icon} size={22} />
            <span><strong>{promise.title}</strong><small>{promise.detail}</small></span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrustBar;
