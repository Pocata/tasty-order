"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const router = useRouter();

  const handleLogin = async (e) => {
    // 雖然你現在沒用 form 標籤，但養成好習慣加上去也無妨
    if (e && e.preventDefault) e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      // 重要：加上這個 header，後端解析 req.json() 才會更穩定
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      alert("登入成功！");
      // 先跳轉，再刷新狀態
      router.push("/inline.app/user");
      router.refresh();
    } else {
      alert("登入失敗：" + (data.message || "帳號密碼錯誤"));
    }
  };

  return (
    <div className="p-8 max-w-sm mx-auto border mt-20 rounded shadow">
      <h1 className="text-xl font-bold mb-4 text-center">會員登入</h1>

      <input
        className="w-full border p-2 mb-2 rounded"
        placeholder="帳號 (admin)"
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-4 rounded"
        type="password"
        placeholder="密碼 (1234)"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button
        onClick={handleLogin}
        className="w-full bg-black text-white p-2 rounded hover:bg-gray-800 transition"
      >
        登入
      </button>

      <p className="text-xs text-gray-500 mt-4 text-center">
        提示：這是一個測試系統，請使用 admin / 1234 登入
      </p>
    </div>
  );
}
