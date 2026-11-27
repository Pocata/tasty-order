/** app/inline.app/order/[BranchName]/CheckOut */
"use client";
import { useEffect, useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { Dialog } from "radix-ui";
import QuantitySelector from "./QuantitySelector";
import salesTime from "@/public/OrderTime.json";
import { ClockIcon } from "@radix-ui/react-icons";
import Calender from "./CalenderRange";

import { useRouter } from "next/navigation";
export default function CheckOut(props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const {
    cart,
    addToCart,
    removeFromCart,

    totalPrice,
  } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  //  宣告狀態來記錄選擇的時間，預設帶入第一個時間選項
  const [selectedTime, setSelectedTime] = useState(salesTime[0]?.time || "");

  const [pickupDate, setPickupDate] = useState(null);

  const [cartOpen, setCartOpen] = useState(false);

  const handleCart = () => {
    if (cart.length > 0) {
      setCartOpen(true);
      console.log("openCart");
    } else {
    }
  };
  const formatPickupDate = (date) => {
    if (!date) return "尚未選擇";

    // 利用 Intl.DateTimeFormat 來抓出「幾月幾日」與「星期幾」
    const month = date.getMonth() + 1; // getMonth() 從 0 開始，所以要 +1
    const day = date.getDate();

    // 自動取得中文星期（例如：「週二」、「星期二」）
    const weekday = new Intl.DateTimeFormat("zh-TW", {
      weekday: "short",
    }).format(date);

    // 組合起來：例如 "10月27日 (週二)" 或者 "週二, 10月27日"
    return `${weekday}, ${month}月${day}日`;
  };
  //  宣告狀態來記錄選擇的日期時間
  const [orderTime, setOrderTime] = useState("");

  //  宣告一個狀態來追蹤是否已經在客戶端掛載
  const [isMounted, setIsMounted] = useState(false);

  //用來確認訂單時間確認是窗關閉狀態
  const [OrederTimeCheck, setOrderTimeCheck] = useState(false);

  useEffect(() => {
    setIsMounted(true); // 當元件跑到瀏覽器時，設為 true
  }, []);

  if (!isMounted) {
    return null;
  }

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
    router.push(`/inline.app/order/checkout?${queryParams}`);
  };

  return (
    <div className="CheckBox">
      <Dialog.Root open={cartOpen} onOpenChange={setCartOpen}>
        {/**畫面底部固定點餐 */}
        <section className="CheckOurBar fixed bottom-0 left-0 w-full h-13.5 bg-amber-200 z-50 flex items-center justify-center shadow-lg ">
          <div className=" w-full max-w-5xl flex justify-center ">
            <div
              className="w-[98%] h-11 rounded-md bg-amber-600 text-white text-lg font-bold shadow hover:bg-amber-700 cursor-pointer grid grid-cols-3 items-center"
              style={{ paddingLeft: "16px", paddingRight: "16px" }}
              onClick={handleCart}
            >
              {/* 第 1 欄：左側數量 */}
              <div className="justify-self-start">
                {isMounted && totalItems > 0 && (
                  <div className="bg-amber-800 items-center w-7 h-7  flex justify-center text-sm">
                    {totalItems}
                  </div>
                )}
              </div>

              {/* 第 2 欄：中間文字 */}
              <span className="text-center">立即點餐</span>

              {/* 第 3 欄：右側金額 */}
              {cart.length > 0 && (
                <div className="justify-self-end text-sm">NT$ {totalPrice}</div>
              )}
            </div>
          </div>
        </section>
        {/*Radix Ui Dialog 彈出視窗本體 */}
        <Dialog.Portal>
          <Dialog.Overlay className="DialogOverlay" />
          {/** 🔴 關鍵：加上 h-[85vh] 與 overflow-hidden */}
          <Dialog.Content
            className="DialogContent flex flex-col h-[85vh] overflow-hidden !p-0 "
            onEscapeKeyDown={(e) => {
              e.preventDefault();
            }}
            onPointerDownOutside={(e) => {
              e.preventDefault();
            }}
          >
            {!isMounted ? (
              <div className="flex justify-center items-center h-full">
                載入中...
              </div>
            ) : OrederTimeCheck ? (
              <div className="flex flex-col h-full !p-6">
                <p className="!mb-4 text-lg font-bold">您想要何時拿到餐點</p>
                <p className=" !mb-4 text-sm">目前開放線上訂餐到為未來 7 天</p>
                <div className=" overflow-hidden">
                  {/**date */}
                  <div className="flex justify-center !mb-4 ">
                    <Calender
                      selectedDate={pickupDate}
                      onChange={(date) => setPickupDate(date)}
                    />
                  </div>
                  {/**time */}
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full border p-2 rounded !mb-4"
                  >
                    {salesTime.map((item, index) => (
                      <option value={item.time} key={index}>
                        {item.time}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="!mt-auto !pt-4">
                  <div
                    className="border py-2 hover:cursor-pointer text-center rounded bg-gray-100 "
                    onClick={() => setOrderTimeCheck(false)}
                  >
                    確定資訊
                  </div>
                </div>
              </div>
            ) : cart.length > 0 ? (
              /* 🔴 關鍵：讓內部容器撐滿高且隱藏溢出 */
              <div className="flex flex-col h-full overflow-hidden ">
                {/* 1. Head (固定在上方，不被壓縮) */}
                <Dialog.Title className="DialogTitle  flex justify-center items-center py-4 flex-none  Head">
                  <p className="text-2xl">你的訂單</p>
                </Dialog.Title>

                {/* 2. Middle (中間可滾動區域) */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 middle">
                  {/**取餐時間 */}
                  <section className="bg-blue-200 !p-4 w-full ">
                    <p>預計取餐時間</p>
                    <div className="grid grid-cols-2 !p-4 border rounded-2xl bg-amber-50 items-center">
                      {selectedTime && pickupDate ? (
                        <span>
                          {formatPickupDate(pickupDate)} {selectedTime}
                        </span>
                      ) : (
                        <span>尚未選擇</span>
                      )}
                      <span
                        onClick={() => setOrderTimeCheck(true)}
                        className="hover:cursor-pointer underline justify-self-end text-blue-600"
                      >
                        編輯
                      </span>
                    </div>
                  </section>

                  {/**訂單內容 */}
                  <section className="grid grid-cols-1 gap-4 !px-2">
                    <p className="font-bold">你的訂單</p>
                    {cart.map((item, index) => {
                      return (
                        <article
                          className="grid grid-cols-5 gap-1  p-2  items-center border-b"
                          key={index}
                        >
                          {/**商品縮圖 */}
                          <div className="flex items-center w-12 col-start-1">
                            <img
                              src={item.imgUrl}
                              alt="foodPic"
                              className="w-10 h-10 object-cover"
                            />
                          </div>
                          {/**商品名+單項金額 */}
                          <div className="col-start-2 col-span-2">
                            <p>{item.name}</p>
                            <p className="text-sm font-bold">
                              NT$ {item.price}
                            </p>
                          </div>
                          {/**加法器 */}
                          <div className="grid grid-cols-4 items-center col-start-4">
                            <div
                              className="text-center border hover:cursor-pointer col-span-1 col-start-1 bg-gray-50 "
                              onClick={() =>
                                item.quantity > 1 && addToCart(item, -1)
                              }
                            >
                              -
                            </div>
                            <div className="text-center border-y col-span-2 col-start-2">
                              {item.quantity}
                            </div>
                            <div
                              className="text-center border hover:cursor-pointer col-span-1 col-start-4 bg-gray-50 "
                              onClick={() => addToCart(item, 1)}
                            >
                              +
                            </div>
                          </div>

                          {/**單項總額 +移除 */}
                          <div className="justify-items-stretch col-start-5">
                            <p className="text-end font-bold">
                              NT$ {item.price * item.quantity}
                            </p>
                            <div
                              className="text-end text-sm text-red-600 hover:cursor-pointer"
                              onClick={() => removeFromCart(item.name)}
                            >
                              移除
                            </div>
                          </div>
                        </article>
                      );
                    })}

                    <div className="grid grid-cols-2 font-bold">
                      <div>總付款金額</div>
                      <div className=" text-right px-2 ">NT$ {totalPrice}</div>
                    </div>
                  </section>
                </div>

                <Dialog.Description className="sr-only">
                  這是購物車確認單
                </Dialog.Description>

                {/* 3. Foot (固定在下方，不被壓縮) */}
                <div className="Foot bg-white flex-none">
                  {selectedTime && pickupDate && (
                    <div className="bg-amber-200 w-full px-6 py-2">
                      <span className="text-sm">
                        您正在下訂 {formatPickupDate(pickupDate)} 預約{" "}
                        {selectedTime}
                        取餐的外帶訂單。
                      </span>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-2 !p-4">
                    <Dialog.Close asChild>
                      <div className="border text-center !py-2  hover:cursor-pointer bg-gray-50">
                        繼續點餐
                      </div>
                    </Dialog.Close>
                    <div
                      className="border text-center !py-2  bg-blue-500 text-white hover:cursor-pointer rounded "
                      onClick={handleCheckoutSubmit}
                    >
                      前往結帳
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full items-center ">
                <div className=" flex-1 w-full  flex items-center justify-center text-gray-500 font-medium ">
                  您的購物車中沒有任何品項
                </div>
                <Dialog.Close asChild>
                  <div className="mt-auto w-3xs !mb-3  text-center !py-2 hover:cursor-pointer bg-amber-600 text-amber-50 rounded">
                    返回點餐
                  </div>
                </Dialog.Close>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
