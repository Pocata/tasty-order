/*CarContext.jsx 購物車核心 */
"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // 1. 初始化：從瀏覽器拿回之前的購物車紀錄
  useEffect(() => {
    const savedCart = localStorage.getItem("tasty-cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // 2. 儲存：當 cart 變動時，自動存進 localStorage
  useEffect(() => {
    localStorage.setItem("tasty-cart", JSON.stringify(cart));
  }, [cart]);

  // 3. 加入購物車的功能
  const addToCart = (product) => {
    setCart((prev) => {
      const isExist = prev.find((item) => item.id === product.id);
      if (isExist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // 新增：刪除商品功能
  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, setCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
