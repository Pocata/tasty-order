"use client";

import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import BranchShop from "../../../public/BranchShop.json";
import Link from "next/link";

export default function OrderPage() {
  const [visibleCount, setVistibleCount] = useState(5);
  const visibleShops = BranchShop.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVistibleCount((prevCount) => {
      const remaining = BranchShop.length - prevCount;
      if (remaining < 5) {
        return BranchShop.length;
      }
      return prevCount + 5;
    });
  };
  // 計算按鈕上要顯示的「剩餘可展開家數」
  const remainingCount = BranchShop.length - visibleCount;
  const nextDisplayCount = remainingCount < 5 ? remainingCount : 5;

  return (
    <div>
      <div>
        <div>外帶</div>
      </div>
      <div>
        <p>選擇的外帶餐廳</p>

        <div>
          {visibleShops.map((item, index) => (
            <div key={index}>
              <Link href={`/inline.app/order/${item.BranchName}`}>
                <div>
                  <img src="/pic/pic01.jpg" alt="" />
                </div>
                <div>
                  <div>
                    <p>{item.BranchName}</p>
                  </div>
                  <div>
                    <p>{item.address}</p>
                  </div>
                  <div>外帶</div>
                </div>
                <hr />
              </Link>
            </div>
          ))}

          <div>
            {/* 5. 還有剩餘資料時才顯示按鈕 */}
            {visibleCount < BranchShop.length && (
              <button onClick={handleLoadMore}>
                展開鄰近{nextDisplayCount}家分店
              </button>
            )}
            <p>歡迎使用 TASTy西堤牛排 外帶取餐服務。</p>
            <p>每家分店預計取餐時間有所差異，以各分店顯示資訊為準。</p>
          </div>
        </div>
      </div>
    </div>
  );
}
