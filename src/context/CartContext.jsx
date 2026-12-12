import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('raiz_viva_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('raiz_viva_cart', JSON.stringify(cart));
  }, [cart]);

  const [lastOrder, setLastOrder] = useState(() => {
    const saved = localStorage.getItem('raiz_viva_last_order');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (lastOrder) {
      localStorage.setItem('raiz_viva_last_order', JSON.stringify(lastOrder));
    }
  }, [lastOrder]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, cantidad: Math.min(item.cantidad + quantity, product.stock) }
            : item
        );
      }
      return [...prev, { ...product, cantidad: Math.min(quantity, product.stock) }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, cantidad) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, cantidad: Math.max(1, Math.min(cantidad, item.stock)) } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const processPaymentOrder = ({ customer, delivery }) => {
    const forceSuccess = localStorage.getItem('raiz_viva_retry_force_success') === 'true';
    const isSuccess = forceSuccess ? true : Math.random() >= 0.5;

    if (isSuccess) {
      localStorage.removeItem('raiz_viva_retry_force_success');
    } else {
      localStorage.setItem('raiz_viva_retry_force_success', 'true');
    }

    const order = {
      number: `RV-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleString('es-CL'),
      customer,
      delivery,
      items: cart,
      total: totalPrice,
      status: isSuccess ? 'approved' : 'error',
    };

    setLastOrder(order);
    if (isSuccess) clearCart();
    return isSuccess;
  };

  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <CartContext.Provider
      value={{ cart, lastOrder,addToCart, removeFromCart, updateQuantity, clearCart, processPaymentOrder, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);