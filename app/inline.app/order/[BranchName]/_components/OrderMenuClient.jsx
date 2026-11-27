// app/inline.app/[BranchName]/_components/OrderMenuClient.jsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchItems } from "@/services/menuService";
import MenuSection from "./MenuSection";
import { Dialog } from "radix-ui";
import { Cross2Icon, CrossCircledIcon } from "@radix-ui/react-icons";
import "./OrderMenuClient.css";
import QuantitySelector from "./QuantitySelector";
import { useCart } from "@/app/context/CartContext";
import BranchShop from "@/public/BranchShop.json";

export default function OrderMenuClient(props) {
  const [menu, setMenu] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null); //紀錄當前選中餐點
  const [quantity, setQuantity] = useState(1); // ⬅️ 2. 新增數量的 State
  const { cart, addToCart } = useCart();

  // 點擊「確定資訊 / 前往結帳」時觸發的函式
  const handleCheckoutSubmit = () => {
    // 1. 檢查購物車是不是空的
    if (cart.length === 0) {
      alert("您的購物車中沒有任何品項！");
      return;
    }

    // 2. 格式化日期（轉成字串，例如 "2026-05-20"）
    const formattedDate = pickupDate
      ? pickupDate.toISOString().split("T")[0]
      : "";

    // 3. 把分店、日期、時間透過 Query String 帶到下一個頁面（例如 /checkout 頁面）
    // 註：購物車品項因為是複雜陣列，建議存在 Context 裡，或者用 JSON.stringify 轉字串帶過去
    const queryParams = new URLSearchParams({
      branch: props.BranchName,
      date: formattedDate,
      time: selectedTime,
    }).toString();

    // 4. 跳轉到結帳頁面
    router.push(`/checkout?${queryParams}`);
  };

  // 新增一個 State 用來記錄目前正在看哪一個區塊的 id
  const [activeSection, setActiveSection] = useState("salad-section");

  //  建立點擊滾動的輔助函式
  const scrollToSection = (sectionId) => {
    console.log(sectionId);

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth", // 平滑滾動特效
        block: "start", // 捲動到畫面的最上方
      });
      setActiveSection(sectionId);
    }
  };

  const currentShop = BranchShop?.find(
    (shop) => shop.BranchName === props.BranchName,
  );
  console.log("找到的 currentShop 結果:", currentShop);

  useEffect(() => {
    fetchItems(setMenu);
    const sectionIds = [
      "salad-section",
      "single-section",
      "drink-soup-section",
    ];
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        // 當區塊進入畫面的比例超過 50% 時，就切換目前的 active 狀態
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      // 調整判定範圍：讓畫面中間區域作為觸發點
      rootMargin: "-20% 0px -50% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    // 開始監聽所有對應的 DOM 元素
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // 清理函式：當元件卸載時取消監聽
    return () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleOpenMenu = (item) => {
    setModalOpen(true);
    setSelectedItem(item);
    setQuantity(1); // ⬅️ 每次點新餐點，數量重設為 1
    console.log("被點擊的" + item.name);
  };

  // 加入購物車事件
  const handleAddToCart = () => {
    if (!selectedItem) return;

    // ✅ 正式寫入購物車 Context (帶入當前餐點與選擇的數量)
    addToCart(selectedItem, quantity);
    setModalOpen(false); // 關閉 Modal
  };

  return (
    <main className="w-full flex justify-center ">
      {currentShop && (
        <div className="content w-full max-w-5xl mx-auto my-7 px-4 ">
          <p className="font-extrabold text-4xl">
            TASTy西堤牛排 {currentShop.BranchName}
          </p>
          <p>地址：{currentShop.address}</p>
          <p>電話：{currentShop.tel}</p>
          <div className="!my-3">
            <h3>外帶注意事項</h3>
            <p>
              請依照簡訊告知的「取餐時間」到店報「取餐代碼」取餐，不用提早到店哦！
            </p>
            <p>
              ✔當您點完餐點，收到「驗證碼」與「收到取餐代碼」才算‘’成功點餐‘’哦！
            </p>
            <p>✔餐廳營業時間開始後，我們才會開始接單。</p>

            <p>✔inline外帶自取優惠恕不得與其他優惠合併使用。</p>
          </div>
          <ul className="flex flex-row gap-6 cursor-pointer font-medium text-gray-500 my-6">
            <li
              onClick={() => scrollToSection("salad-section")}
              className={`transition-colors pb-1 ${
                activeSection === "salad-section"
                  ? "text-red-600 font-bold border-b-2 border-red-600"
                  : "hover:text-gray-800"
              }`}
            >
              人氣主餐&主廚沙拉
            </li>
            <li
              onClick={() => scrollToSection("single-section")}
              className={`transition-colors pb-1 ${
                activeSection === "single-section"
                  ? "text-red-600 font-bold border-b-2 border-red-600"
                  : "hover:text-gray-800"
              }`}
            >
              招牌單點
            </li>
            <li
              onClick={() => scrollToSection("drink-soup-section")}
              className={`transition-colors pb-1 ${
                activeSection === "drink-soup-section"
                  ? "text-red-600 font-bold border-b-2 border-red-600"
                  : "hover:text-gray-800"
              }`}
            >
              湯品/飲品
            </li>
          </ul>
          <hr />
          <Dialog.Root open={modalOpen} onOpenChange={setModalOpen}>
            <section className=" flex flex-col gap-8 w-full   ">
              {/* 區塊：沙拉 */}
              <MenuSection
                title="人氣主餐&主廚沙拉"
                items={menu.filter((item) => item.tag === "沙拉")}
                onItemClick={handleOpenMenu}
                id="salad-section"
              />
              {/* 區塊：招牌單點 */}
              <MenuSection
                title="招牌單點"
                items={menu.filter((item) => item.tag === "招牌單點")}
                onItemClick={handleOpenMenu}
                id="single-section"
              />
              {/* 區塊：湯品/飲品 */}
              <MenuSection
                title="湯品/飲品"
                items={menu.filter(
                  (item) => item.tag === "飲品" || item.tag === "湯品",
                )}
                onItemClick={handleOpenMenu}
                id="drink-soup-section"
              />
            </section>

            {/*Radix Ui Dialog 彈出視窗本體 */}
            <Dialog.Portal>
              {/**Contains all the parts of dailog */}
              <Dialog.Overlay className="DialogOverlay" />
              {/** 背景遮罩*/}
              <Dialog.Content className="DialogContent  flex flex-col gap-4 h-[85vh] !p-0 overflow-hidden">
                {selectedItem && (
                  <>
                    {/* 1. 上半部：可滾動的內容區域 */}
                    <div className="flex flex-1 flex-col overflow-y-auto scrollbar-none !p-6 gap-3">
                      <div className="flex flex-row gap-3.5 ">
                        <img src={selectedItem.imgUrl} alt="foodPic" />
                        <div>
                          <Dialog.Title className="DialogTitle">
                            <p className="font-bold leading-8 text-[1.2rem]">
                              {selectedItem.name}
                            </p>
                          </Dialog.Title>
                          <p className="font-bold text-[0.7rem]">
                            NT${selectedItem.price}
                          </p>
                        </div>
                      </div>
                      <Dialog.Description className="text-[0.7rem]">
                        {selectedItem.description}
                      </Dialog.Description>
                    </div>
                    {/* 2. 下半部：固定在最底部的按鈕與數量區 */}
                    {/* 3. 在 Modal 裡面放置數量選擇器與小計價格 */}
                    <div className="mt-auto flex items-center justify-between !p-4 bg-white border-t border-gray-100 shadow-[0_-6px_15px_-3px_rgba(0,0,0,0.1)] z-10 ">
                      {/* 使用我們的數量選擇器 */}
                      <QuantitySelector
                        value={quantity}
                        onChange={setQuantity}
                      />
                      {/**購物車button */}
                      <div className="flex justify-center text-sm font-medium text-amber-50 bg-amber-600  h-10 w-50 items-center    ">
                        <button
                          onClick={() => {
                            handleAddToCart();
                          }}
                          className="hover:cursor-pointer"
                        >
                          <span className="text-[15px]   ">Add to Cart</span>
                          <span className=" text-[10px]  right-8 bottom-7 absolute  ">
                            NT${selectedItem.price * quantity}
                          </span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
                {/* 關閉按鈕 */}
                <Dialog.Close asChild>
                  <button className="IconButton " aria-label="Close">
                    <Cross2Icon className="h-5 w-5 rounded-full text-amber-50 bg-gray-400 border-2 border-gray-400 " />
                  </button>
                </Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      )}
    </main>
  );
}
