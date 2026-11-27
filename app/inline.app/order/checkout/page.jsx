// app/inline.app/order/checkout/page.jsx
"use client";
import { useEffect, useState, Suspense } from "react";
import { useCart } from "@/app/context/CartContext";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import * as React from "react";
import { Switch, RadioGroup, Label, Form, Checkbox } from "radix-ui";
import { ClockIcon, CheckIcon } from "@radix-ui/react-icons";
import "./checkout.css";
import Phone from "./_conponents/Phone";
import { postOrder } from "@/services/orderService";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const branch = searchParams.get("branch");
  const { cart, totalPrice } = useCart();
  const date = searchParams.get("date");
  const time = searchParams.get("time");
  const router = useRouter();

  const dateParts = date ? date.split("-") : [];
  const year = dateParts[0];
  const month = dateParts[1];
  const day = dateParts[2];

  // 1. 所有表單欄位與錯誤訊息的 State
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);

  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState(false);

  // 第一個 Checkbox：惡意棄單條款
  const [agreedRule, setAgreedRule] = useState(false);
  const [agreedRuleError, setAgreedRuleError] = useState(false);

  // 第二個 Checkbox：優惠資訊
  const [agreedPromo, setAgreedPromo] = useState(false);
  const [agreedPromoError, setAgreedPromoError] = useState(false);

  const [note, setNote] = useState("");
  const [invoiceType, setInvoiceType] = useState("person");
  const [needCutlery, setNeedCutlery] = useState(false);
  const [gender, setGender] = useState("female");

  const [isMounted, setIsMounted] = useState(false);
  // 2. 統一在 handleSubmit 內進行全方位檢查
  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasError = false;

    if (!name.trim()) {
      setNameError(true);
      hasError = true;
    }
    if (!phone) {
      setPhoneError(true);
      hasError = true;
    }
    if (!email.trim()) {
      setEmailError(true);
      hasError = true;
    }
    if (!agreedRule) {
      setAgreedRuleError(true);
      hasError = true;
    }
    if (!agreedPromo) {
      setAgreedPromoError(true);
      hasError = true;
    }

    if (hasError) {
      alert("有欄位未填寫完整");
      console.log("有欄位未填寫完整");
      return;
    }

    const orderData = {
      branch,
      date: `${year}-${month}-${day}`,
      time,
      cart,
      totalPrice,
      contactInfo: {
        needCutlery,
        name,
        gender,
        phone,
        email,
        note,
        invoiceType,
        agreedRule,
        agreedPromo,
      },
    };
    console.log("送出訂單成功！開始傳輸至api", orderData);
    // 通過所有驗證，執行結帳流程
    await postOrder(orderData);
    localStorage.removeItem("tasty-cart");
    router.push("/inline.app/order");
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <main className="flex justify-center p-8">載入中...</main>;
  }

  function backToMenu() {
    branch
      ? router.push(`/inline.app/order/${branch}`)
      : router.push("/inline.app/order/");
  }

  return (
    <main className="flex justify-center">
      {date && time && branch ? (
        <div className="grid grid-cols-3 gap-5 !p-5 w-full xl:!mx-90 lg:!mx-20 md:!mx-6">
          <section className="flex justify-center items-center text-center w-full md:text-3xl md:col-span-2 md:col-start-2 md:font-bold md:row-span-2 md:row-start-1 xs:text-2xl xs:col-span-3 xs:col-start-1 xs:font-bold xs:row-start-1">
            確認訂單與填寫聯絡資訊
          </section>

          {/**左側：訂單明細 */}

          <section className=" flex flex-col row-start-3 md:col-span-1 xs:col-span-3 ">
            <div className="border rounded-sm flex flex-col">
              <article>
                <div>
                  <img
                    src="/pic/pic01.jpg"
                    alt="封面"
                    className="md:block xs:hidden"
                  />
                  <div className="font-bold !p-4 text-[18px]">
                    TASTy西堤牛排 {branch}
                  </div>
                </div>
              </article>
              <hr
                style={{
                  border: "none",
                  borderTopStyle: "solid",
                  borderWidth: "1px",
                  borderColor: "rgb(165, 157, 157)",
                }}
              />
              <article className="flex flex-col !p-4">
                <div>外帶</div>
                <div className="flex items-center gap-2">
                  <ClockIcon />
                  <span className="font-bold">
                    {parseInt(month, 10)}月{parseInt(day, 10)}日{" " + time}
                  </span>
                </div>
              </article>
              <hr
                style={{
                  border: "none",
                  borderTopStyle: "solid",
                  borderWidth: "1px",
                  borderColor: "rgb(165, 157, 157)",
                }}
              />
              <div className="!p-4">
                <article>
                  {cart.map((item, index) => (
                    <div
                      className="grid grid-cols-3 !p-1 items-center"
                      key={index}
                    >
                      <div className="col-span-1 col-start-1">
                        <span className="text-amber-600">x{item.quantity}</span>
                      </div>
                      <div className="col-span-2 col-start-2 flex items-center justify-between">
                        <div>
                          <p>{item.name}</p>
                          <p className="text-sm font-medium">NT${item.price}</p>
                        </div>
                        <div className="font-medium">
                          <p>NT${item.quantity * item.price}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </article>
                <hr
                  style={{
                    border: "none",
                    borderTopStyle: "solid",
                    borderWidth: "1px",
                    borderColor: "rgb(165, 157, 157)",
                  }}
                />
                <article className="flex justify-between text-[17px] font-bold">
                  <span>總付款金額</span>
                  <span>NT${" " + totalPrice}</span>
                </article>
              </div>
            </div>
          </section>

          {/**右側：填寫表單 */}
          <Form.Root
            className="userinfo grid grid-cols-1 gap-5 md:col-span-2 md:row-start-3 xs:col-span-3 xs:row-start-4"
            onSubmit={handleSubmit}
          >
            {/** 1. 免洗餐具 */}
            <article className="border rounded-sm flex items-center justify-center !p-4">
              <div style={{ display: "flex", alignItems: "center" }}>
                <label
                  id="airplane-mode-label"
                  htmlFor="airplane-mode"
                  className="Label"
                  style={{ paddingRight: 15 }}
                >
                  需要免洗餐具或吸管嗎？
                  <p className="text-sm">
                    因應減塑環保，如無特別要求，店家將不主動提供餐具。
                  </p>
                </label>
                <Switch.Root
                  id="airplane-mode"
                  aria-labelledby="airplane-mode-label"
                  className="SwitchRoot"
                  checked={needCutlery}
                  onCheckedChange={(checked) => setNeedCutlery(checked)}
                >
                  <Switch.Thumb className="SwitchThumb" />
                </Switch.Root>
              </div>
            </article>

            {/** 2. 付款方式 */}
            <article className="border rounded-sm !p-4">
              <p className="text-[20px]">付款方式</p>
              <RadioGroup.Root
                className="RadioGroupRoot"
                defaultValue="default"
                aria-label="View density"
              >
                <div
                  style={{ display: "flex", alignItems: "center" }}
                  className="!p-2 gap-2"
                >
                  <RadioGroup.Item
                    className="RadioGroupItem"
                    value="default"
                    id="r1"
                  >
                    <RadioGroup.Indicator className="RadioGroupIndicator" />
                  </RadioGroup.Item>
                  <label className="Label" htmlFor="r1">
                    現場付款
                  </label>
                </div>
              </RadioGroup.Root>
              <hr />
              <div className="flex flex-row justify-between !p-2">
                <span>付款金額</span>
                <span>NT${totalPrice}</span>
              </div>
            </article>

            {/** 3. 聯絡資訊 */}
            <article className="border rounded-sm !p-4">
              <p className="text-[20px] font-bold mb-4">聯絡資訊</p>

              <div className="flex flex-col gap-4">
                {/* 姓名與性別 */}
                <div className="flex gap-4 lg:flex-row md:flex-col">
                  <div className="FormField flex flex-col flex-1">
                    <div className="flex justify-between items-baseline">
                      <label className="FormLabel">
                        姓名<span className="text-amber-600">*</span>
                      </label>
                      {nameError && (
                        <span className="text-xs text-red-500">請輸入姓名</span>
                      )}
                    </div>
                    <input
                      className="Input border rounded-sm p-2"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (e.target.value) setNameError(false);
                      }}
                    />
                  </div>

                  <div className="FormField flex items-end">
                    <RadioGroup.Root
                      className="RadioGroupRoot flex gap-2"
                      defaultValue="female"
                      aria-label="性別選擇"
                      onValueChange={(val) => setGender(val)}
                    >
                      <div className="flex items-center gap-1">
                        <RadioGroup.Item
                          className="RadioGroupItem"
                          value="female"
                          id="gender-female"
                        >
                          <RadioGroup.Indicator className="RadioGroupIndicator" />
                        </RadioGroup.Item>
                        <label className="Label" htmlFor="gender-female">
                          小姐
                        </label>
                      </div>
                      <div className="flex items-center gap-1">
                        <RadioGroup.Item
                          className="RadioGroupItem"
                          value="male"
                          id="gender-male"
                        >
                          <RadioGroup.Indicator className="RadioGroupIndicator" />
                        </RadioGroup.Item>
                        <label className="Label" htmlFor="gender-male">
                          先生
                        </label>
                      </div>
                      <div className="flex items-center gap-1">
                        <RadioGroup.Item
                          className="RadioGroupItem"
                          value="other"
                          id="gender-other"
                        >
                          <RadioGroup.Indicator className="RadioGroupIndicator" />
                        </RadioGroup.Item>
                        <label className="Label" htmlFor="gender-other">
                          其他
                        </label>
                      </div>
                    </RadioGroup.Root>
                  </div>
                </div>

                {/* 手機號碼 */}
                <div className="FormField flex flex-col">
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-baseline">
                      <label className="Label">
                        手機<span className="text-amber-600">*</span>
                      </label>
                      {phoneError && (
                        <span className="text-xs text-red-500">
                          請輸入手機號碼
                        </span>
                      )}
                    </div>
                    <Phone
                      value={phone}
                      onChange={(val) => {
                        setPhone(val);
                        if (val) setPhoneError(false);
                      }}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="FormField flex flex-col">
                  <div className="flex justify-between items-baseline">
                    <label className="FormLabel">
                      訂餐人 Email<span className="text-amber-600">*</span>
                    </label>
                    {emailError && (
                      <span className="text-xs text-red-500">請輸入 Email</span>
                    )}
                  </div>
                  <input
                    className="Input border rounded-sm p-2 "
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (e.target.value) setEmailError(false);
                    }}
                  />
                </div>

                {/* 其他備註 */}
                <div className="FormField flex flex-col">
                  <label className="FormLabel">其他備註</label>
                  <textarea
                    className="Textarea border rounded-sm p-2"
                    placeholder="請問對訂單有什麼需求呢？"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
              </div>
            </article>

            {/** 4. 發票開立方式 */}
            <article className="border rounded-sm !p-4">
              <div className="FormField flex flex-col !p-3 !gap-4">
                <p className="text-xl">發票開立方式</p>
                <RadioGroup.Root
                  className="RadioGroupRoot flex !flex-col !gap-3"
                  // defaultValue="person"
                  aria-label="發票開立方式"
                  value={invoiceType}
                  onValueChange={(val) => setInvoiceType(val)}
                >
                  <div className="flex items-center gap-2">
                    <RadioGroup.Item
                      className="RadioGroupItem"
                      value="person"
                      id="ticket-person"
                    >
                      <RadioGroup.Indicator className="RadioGroupIndicator" />
                    </RadioGroup.Item>
                    <label className="Label" htmlFor="ticket-person">
                      個人發票
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroup.Item
                      className="RadioGroupItem"
                      value="company"
                      id="ticket-company"
                    >
                      <RadioGroup.Indicator className="RadioGroupIndicator" />
                    </RadioGroup.Item>
                    <label className="Label" htmlFor="ticket-company">
                      公司發票
                    </label>
                  </div>
                  <p className="text-sm">
                    inline會將發票資訊傳店家，實際開立發票方式以該店家為主。
                  </p>
                </RadioGroup.Root>
              </div>
            </article>

            {/** 5. 政策須知 */}
            <article className="rounded-sm !p-4 flex flex-col gap-2 bg-gray-200">
              <p className="text-xl">付款及取消政策須知</p>
              <p>
                訂單成立後，餐廳會依據消費者訂單內指定品項備料及預留食材，因此訂單成立後無法於線上取消訂單後退款，如有任何訂單相關問題，請直接聯繫餐廳：02-2369-9148
              </p>
              <p>發票請直接聯繫店家索取。</p>
              <p>營業人名稱: 王品餐飲股份有限公司</p>
              <p>統一編號: 84630426</p>
            </article>

            {/** 6. 第一個勾選框（惡意棄單條款） */}
            <article className="border rounded-sm !p-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <Checkbox.Root
                    className="CheckboxRoot w-5 h-5 border rounded flex items-center justify-center bg-white"
                    id="rule-checkbox"
                    checked={agreedRule}
                    onCheckedChange={(checked) => {
                      setAgreedRule(checked);
                      if (checked) setAgreedRuleError(false);
                    }}
                  >
                    <Checkbox.Indicator className="CheckboxIndicator flex items-center justify-center  text-amber-600 ">
                      <CheckIcon />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  <label
                    className="Label cursor-pointer text-sm "
                    htmlFor="rule-checkbox"
                  >
                    我已同意一旦有惡意棄單紀錄，日後將無法再使用線上訂餐功能。 *
                  </label>
                </div>
                {agreedRuleError && (
                  <span className="text-xs text-red-500 ">
                    同意後才能使用服務
                  </span>
                )}
              </div>
            </article>

            {/** 7. 第二個勾選框（優惠資訊） */}
            <article className="border rounded-sm !p-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <Checkbox.Root
                    className="CheckboxRoot w-5 h-5 border rounded flex items-center justify-center bg-white"
                    id="promo-checkbox"
                    checked={agreedPromo}
                    onCheckedChange={(checked) => {
                      setAgreedPromo(checked);
                      if (checked) setAgreedPromoError(false);
                    }}
                  >
                    <Checkbox.Indicator className="CheckboxIndicator flex items-center justify-center text-amber-600">
                      <CheckIcon />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  <label
                    className="Label cursor-pointer text-sm"
                    htmlFor="promo-checkbox"
                  >
                    我願意收到TASTy西堤牛排和集團餐廳的相關優惠與活動資訊 *
                  </label>
                </div>
                {agreedPromoError && (
                  <span className="text-xs text-red-500">
                    同意後才能使用服務
                  </span>
                )}
              </div>
            </article>

            <p>
              按下確認代表我已閱讀並同意{" "}
              <Link
                rel="stylesheet"
                href="https://restaurant.inline.app/zh/tos"
                target="_blank"
                className="!text-amber-600  !underline font-medium"
              >
                inline服務條款
              </Link>{" "}
              與
              <Link
                rel="stylesheet"
                href="https://inline.app/privacy"
                target="_blank"
                className="!text-amber-600 !underline font-medium"
              >
                {" "}
                inline隱私權條款
              </Link>
            </p>

            {/** 8. 送出按鈕 */}
            <article className=" rounded-sm !p-4 bg-amber-600 text-white p-3 text-center hover:cursor-pointer">
              <button
                type="submit"
                className="Button rounded-md font-bold mt-2 hover:bg-amber-700 transition-colors cursor-pointer  "
              >
                下訂單
              </button>
            </article>
          </Form.Root>
        </div>
      ) : (
        <div className="border">
          <p className="">有資訊未填寫完成，點選確認後返回訂餐頁面</p>
          <div onClick={backToMenu} className="border cursor-pointer p-2">
            確認
          </div>
        </div>
      )}
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={<main className="flex justify-center p-8">載入中...</main>}
    >
      <CheckoutContent />
    </Suspense>
  );
}
