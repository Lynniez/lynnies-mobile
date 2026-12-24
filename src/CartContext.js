import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "lynnies-cart";
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ product, qty }]
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((value) => { if (value) setItems(JSON.parse(value)); })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(items)).catch(() => {});
  }, [items, loaded]);

  const add = (product) =>
    setItems((cur) => {
      const line = cur.find((l) => l.product.id === product.id);
      return line
        ? cur.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l))
        : [...cur, { product, qty: 1 }];
    });

  const decrease = (id) =>
    setItems((cur) =>
      cur.flatMap((l) => (l.product.id !== id ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []))
    );

  const remove = (id) => setItems((cur) => cur.filter((l) => l.product.id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((n, l) => n + l.qty, 0);
  const total = items.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  return <CartContext.Provider value={{ items, count, total, add, decrease, remove, clear }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
