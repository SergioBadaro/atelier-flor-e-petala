import { useEffect } from "react";
import { formatCurrency } from "../utils/formatCurrency.js";
import Icon from "./Icon.jsx";
import "./CartDrawer.css";

function CartDrawer({ items, total, onClose, onChangeQuantity }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const message = items
    .map((item) => `${item.quantity}x ${item.name} (${formatCurrency(item.price)})`)
    .join("\n");
  const checkoutUrl = `https://wa.me/?text=${encodeURIComponent(
    `Olá, Flor & Pétala! Gostaria de fazer este pedido:\n${message}\nTotal dos produtos: ${formatCurrency(total)}\nPodem me contar sobre a entrega?`,
  )}`;

  return (
    <div
      className="drawer-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-header">
          <div>
            <p className="eyebrow">ENCOMENDA FLORIDA</p>
            <h2 id="cart-title">Seu pedido</h2>
          </div>
          <button className="drawer-close" type="button" onClick={onClose} aria-label="Fechar pedido">
            <Icon name="close" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <Icon name="flower" size={36} />
            <h3>Ainda não tem flor por aqui.</h3>
            <p>Encontre seu arranjo favorito e a gente prepara tudo com carinho.</p>
            <button className="button button-primary" type="button" onClick={onClose}>Voltar às flores</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt="" />
                  <div className="cart-item-copy">
                    <strong>{item.name}</strong>
                    <span>{formatCurrency(item.price)}</span>
                    <div className="quantity-control">
                      <button
                        type="button"
                        aria-label={`Remover uma unidade de ${item.name}`}
                        onClick={() => onChangeQuantity(item.id, -1)}
                      ><Icon name="minus" size={14} /></button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Adicionar uma unidade de ${item.name}`}
                        onClick={() => onChangeQuantity(item.id, 1)}
                      ><Icon name="plus" size={14} /></button>
                    </div>
                  </div>
                  <strong className="cart-item-total">{formatCurrency(item.price * item.quantity)}</strong>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <div><span>Subtotal dos produtos</span><strong>{formatCurrency(total)}</strong></div>
              <small>Combinamos a entrega com você pelo WhatsApp.</small>
              <a className="button button-primary checkout-button" href={checkoutUrl} target="_blank" rel="noreferrer">
                Continuar pelo WhatsApp <Icon name="arrow" size={16} />
              </a>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
