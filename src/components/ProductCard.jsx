import { formatCurrency } from "../utils/formatCurrency.js";
import Icon from "./Icon.jsx";
import "./ProductCard.css";

function ProductCard({ product, onAddItem }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </div>
      <div className="product-details">
        <div className="product-title-line">
          <h3>{product.name}</h3>
          <span className="product-price">{formatCurrency(product.price)}</span>
        </div>
        <p>{product.description}</p>
        <button className="product-add" type="button" onClick={() => onAddItem(product)}>
          Adicionar ao pedido <Icon name="plus" size={15} />
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
