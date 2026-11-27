//app/services/menuService.js
"use client";
const API_URL = "/api/menu";

// 1. GET: 取得所有菜單項目 (Read)
export const fetchItems = async (setMenu) => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("讀取菜單失敗"); //
    const data = await res.json();
    setMenu(data);
    return data;
  } catch (err) {
    console.error("fetchItems error:", err);
  }
};

// 2. POST: 新增菜單項目 (Create)
// export const createMenuItem = async (newItem) => {
//   try {
//     const res = await fetch(API_URL, {
//       method: "POST",
//       // 注意：傳送 FormData 時不要手動設定 Content-Type Header
//       body: formData,
//     });

//     if (!res.ok) {
//       const errorData = await res.json().catch(() => ({}));
//       throw new Error(errorData.error || `新增餐點失敗 (${res.status})`);
//     }

//     return await res.json();
//   } catch (err) {
//     console.error("createMenuItem error:", err.message);
//     throw err; // 再拋給元件層 (UI) 做 alert 或錯誤提示
//   }
// };

// 3. PUT: 更新菜單項目 (Update)
export const updateMenuItem = async (id, updatedData) => {
  try {
    const res = await fetch(API_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...updatedData }),
    });
    if (!res.ok) throw new Error("更新餐點失敗");
    return await res.json();
  } catch (err) {
    console.error("updateMenuItem error:", err);
    throw err;
  }
};

// 4. DELETE: 刪除菜單項目 (Delete)
export const deleteMenuItem = async (id) => {
  try {
    const res = await fetch(API_URL, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) throw new Error("刪除餐點失敗");
    return await res.json();
  } catch (err) {
    console.error("deleteMenuItem error:", err);
    throw err;
  }
};
