/*CarContext.jsx 購物車核心 */
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import salesTime from "@/public/OrderTime.json";

const CartContext = createContext();

export function CartProvider({ children }) {
  // ✅ 修改點 1：改用函式初始化 (Lazy Initialization)
  // 這樣頁面一載入時，第一時間就會直接拿到 localStorage 的資料，不會先變成空陣列 []
  const [cart, setCart] = useState(() => {
    if (typeof window !== "undefined") {
      const savedCart = localStorage.getItem("tasty-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });
  const [quantity, setQuantity] = useState();

  // 2. 儲存：當 cart 變動時，自動存進 localStorage
  useEffect(() => {
    localStorage.setItem("tasty-cart", JSON.stringify(cart));
    console.log("【最新購物車內容】:", cart); // ✅ 這裡印出來的絕對是最新資料
  }, [cart]);

  // 3. 加入購物車功能 (支援自訂數量 quantityToAdd)
  const addToCart = (product, quantityToAdd = 1) => {
    setCart((prev) => {
      const isExist = prev.find((item) => item.name === product.name);

      if (isExist) {
        return prev.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + quantityToAdd } // ✅ 修正：正解結構，加上傳入的數量
            : item,
        );
      }

      // ✅ 修正：把傳入的 quantityToAdd 當作初始數量
      return [...prev, { ...product, quantity: quantityToAdd }];
    });
  };
  // 新增：刪除商品功能
  const removeFromCart = (productName) => {
    setCart((prev) => prev.filter((item) => item.name !== productName));
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        setCart,

        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
