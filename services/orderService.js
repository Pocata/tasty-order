//services/orderSevice.js
"use client";
import { useRouter } from "next/router";
const API_URL = "/api/order";

// 1. GET: 取得訂單項目 (Read)
export const fetchOrders = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.branch) params.set("branch", filters.branch);
  if (filters.date) params.set("date", filters.date); // 例如 "2026-11-25"
  if (filters.status) params.set("status", filters.status);

  const queryString = params.toString();
  const url = queryString ? `${API_URL}?${queryString}` : API_URL;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || "查詢訂單失敗");
  }

  return await res.json();
};
export const postOrder = async (orderData) => {
  console.log("進入api");

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderData }), // 💡 確保有包成物件傳給後端
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.error || "結帳失敗");

    console.log("送出訂單成功！", result);
    alert("訂單送出成功！");

    // 導向成功頁面或清空購物車
  } catch (err) {
    console.error("結帳錯誤:", err);
    alert(err.message);
  }
};
