// app/inline.app/[BranchName]/_components/QuantitySelector.jsx
"use client";

import { PlusIcon, MinusIcon } from "@radix-ui/react-icons";
import "./QuantitySeletor.css";

export default function QuantitySelector({
  value = 1,
  onChange,
  min = 1,
  max = 99,
}) {
  const handleDecrease = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrease = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="flex items-center border border-gray-200  p-1 bg-gray-50 ">
      {/* 減號按鈕 */}
      <button
        type="button"
        onClick={handleDecrease}
        disabled={value <= min}
        className=" rounded-md bg-white shadow-sm border border-gray-100 text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        <div
          className={`w-16 h-10 flex border-gray-200 justify-center items-center
        ${value <= min ? "bg-gray-200 text-gray-400" : "bg-gray-100  hover:cursor-pointer"}`}
        >
          <MinusIcon className="w-5 h-8" />
        </div>
      </button>

      {/* 當前數量顯示 */}
      <div className="w-27 flex items-center justify-center">
        <span className="w-10 text-center font-semibold text-gray-800 text-sm">
          {value}
        </span>
      </div>

      {/* 加號按鈕 */}
      <button
        type="button"
        onClick={handleIncrease}
        disabled={value >= max}
        className="w-8 h-8 flex items-center justify-center rounded-md bg-white shadow-sm border border-gray-100 text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition hover:cursor-pointer"
      >
        <div
          className={`w-16 h-10 flex border-gray-200 justify-center items-center
        ${value >= max ? "bg-gray-200 text-gray-400" : "bg-gray-100"}`}
        >
          <PlusIcon className="w-5 h-8 " />
        </div>
      </button>
    </div>
  );
}
