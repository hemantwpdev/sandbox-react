import { createContext, useContext, useEffect, useState } from "react";
import { getCart, saveCart, clearCart } from "../utils/cart";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  const addToCart = (productId, quantity = 1) => {
    const updatedCart = [...cartItems];
    const existing = updatedCart.find(item => item.productId === productId);

    if (existing) {
      existing.quantity += quantity;
    } else {
      updatedCart.push({ productId, quantity });
    }

    setCartItems(updatedCart);
    saveCart(updatedCart);
  };

  const updateQuantity = (productId, quantity) => {
    const updatedCart = cartItems.map(item =>
      item.productId === productId
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    );

    setCartItems(updatedCart);
    saveCart(updatedCart);
  };

  const removeFromCart = (productId) => {
    const updatedCart = cartItems.filter(item => item.productId !== productId);
    setCartItems(updatedCart);
    saveCart(updatedCart);
  };

  const clearUserCart = () => {
    setCartItems([]);
    clearCart();
  };

  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearUserCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
