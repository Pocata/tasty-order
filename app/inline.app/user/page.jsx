/** inline.app/user/page.jsx */
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchOrders } from "@/services/orderService"; // 依你的實際路徑調整
import BRANCHES from "@/public/BranchShop.json";

export default function User() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    branch: "",
    date: "",
  });

  const loadOrders = async (currentFilters) => {
    setLoading(true);
    try {
      const data = await fetchOrders(currentFilters);
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 進入頁面時載入訂單；filters 變更時重新查詢
  useEffect(() => {
    loadOrders(filters);
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleResetFilters = () => {
    setFilters({ branch: "", date: "" });
  };

  const handlelogout = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/logout", {
        method: "POST",
      });

      if (!res.ok) {
        throw new Error("登出失敗");
      }

      router.push("/inline.app/login");
      router.refresh();
    } catch (err) {
      console.error("登出錯誤:", err);
      alert(err.message);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">訂單查詢管理</h1>
        <button
          type="button"
          onClick={handlelogout}
          className="px-3 py-1.5 border rounded cursor-pointer"
        >
          logout
        </button>
      </div>

      {/* 篩選條件控制區 */}
      <div className="flex flex-wrap items-end gap-4 p-4 border rounded">
        <div className="flex flex-col gap-1">
          <label htmlFor="branch-select" className="text-sm font-medium">
            分店
          </label>
          <select
            id="branch-select"
            name="branch"
            value={filters.branch}
            onChange={handleFilterChange}
            className="border rounded px-3 py-1.5 bg-white text-black"
          >
            <option value="">全部分店</option>
            {BRANCHES.map((branch) => (
              <option key={branch.BranchName} value={branch.BranchName}>
                {branch.BranchName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="date-input" className="text-sm font-medium">
            日期
          </label>
          <input
            id="date-input"
            type="date"
            name="date"
            value={filters.date}
            onChange={handleFilterChange}
            className="border rounded px-3 py-1.5 bg-white text-black"
          />
        </div>

        <button
          type="button"
          onClick={handleResetFilters}
          className="px-3 py-1.5 border rounded bg-gray-100 hover:bg-gray-200 cursor-pointer"
        >
          清除條件
        </button>
      </div>

      {/* 訂單顯示區 */}
      <div className="space-y-3">
        {loading ? (
          <p className="text-gray-500">載入訂單中...</p>
        ) : orders.length === 0 ? (
          <p className="text-gray-500">查無符合條件的訂單</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="p-4 border rounded space-y-1">
              <div className="font-semibold">訂單編號：{order._id}</div>
              <div className="text-sm">分店：{order.branch || "未填寫"}</div>
              <div className="text-sm">
                建立時間：
                {order.createdAt
                  ? new Date(order.createdAt).toLocaleString("zh-TW")
                  : "無時間紀錄"}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
