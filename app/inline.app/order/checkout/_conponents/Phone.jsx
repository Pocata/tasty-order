import PhoneInput from "react-phone-number-input/input";
import en from "react-phone-number-input/locale/en";
import CountrySelect from "./CountrySelect";
import { useState } from "react";
import "react-phone-number-input/style.css";
import "../checkout.css";
export default function Phone({ value, onChange, required }) {
  const [country, setCountry] = useState("TW");
  const safeValue = typeof value === "string" ? value : undefined;
  return (
    <div className="border rounded-sm flex flex-row">
      <CountrySelect
        labels={en}
        value={country}
        onChange={setCountry}
        className="w-[70%]"
      />

      <PhoneInput
        country={country}
        value={safeValue} // 2. 使用父層傳進來的 value
        onChange={onChange} // 3. 觸發父層的 onChange
        required={required} // 4. 正確接收並套用 required
        placeholder="請輸入手機號碼"
        className="outline-none w-full"
      />
    </div>
  );
}
