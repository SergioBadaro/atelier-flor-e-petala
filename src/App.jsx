import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import ContactSection from "./components/ContactSection.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";
import HeroSection from "./components/HeroSection.jsx";
import ProductSection from "./components/ProductSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import TrustBar from "./components/TrustBar.jsx";
import { useCart } from "./hooks/useCart.js";
import "./styles/global.css";

function App() {
  const [cartIsOpen, setCartIsOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const { items, itemCount, total, addItem, changeQuantity } = useCart();

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function handleAddItem(product) {
    addItem(product);
    setNotice(`${product.name} adicionado ao seu pedido.`);
  }

  return (
    <>
      <SiteHeader itemCount={itemCount} onOpenCart={() => setCartIsOpen(true)} />
      <main>
        <HeroSection />
        <TrustBar />
        <AboutSection />
        <ProductSection onAddItem={handleAddItem} />
        <ContactSection />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />

      {notice && <div className="toast" role="status">{notice}</div>}
      {cartIsOpen && (
        <CartDrawer
          items={items}
          total={total}
          onClose={() => setCartIsOpen(false)}
          onChangeQuantity={changeQuantity}
        />
      )}
    </>
  );
}

export default App;
