import { useMemo, useState } from "react";
import { categories, products } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";
import "./ProductSection.css";

function ProductSection({ onAddItem }) {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const visibleProducts = useMemo(
    () =>
      activeCategory === "Todos"
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  return (
    <section className="product-section" id="flores">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FEITAS PARA PRESENTEAR — OU SE PRESENTEAR</p>
            <h2>Flores para cada <em>momento.</em></h2>
            <p className="section-description">
              Escolha um arranjo pronto ou use como ponto de partida para
              criarmos algo só seu.
            </p>
          </div>
          <span className="product-count">{visibleProducts.length} criações do ateliê</span>
        </div>

        <div className="category-filters" role="group" aria-label="Filtrar flores por categoria">
          {categories.map((category) => (
            <button
              className={`category-filter${activeCategory === category ? " is-active" : ""}`}
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddItem={onAddItem} />
          ))}
        </div>
        <p className="catalog-note">Os tons podem variar um pouquinho conforme as flores da estação.</p>
      </div>
    </section>
  );
}

export default ProductSection;
