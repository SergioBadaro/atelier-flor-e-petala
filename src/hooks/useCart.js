import { useMemo, useState } from "react";

export function useCart() {
  const [items, setItems] = useState([]);

  const itemCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items],
  );
  const total = useMemo(
    () =>
      items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  function addItem(product) {
    setItems((currentItems) => {
      const alreadyAdded = currentItems.some((item) => item.id === product.id);
      if (!alreadyAdded) return [...currentItems, { ...product, quantity: 1 }];

      return currentItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });
  }

  function changeQuantity(productId, amount) {
    setItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  return { items, itemCount, total, addItem, changeQuantity };
}
