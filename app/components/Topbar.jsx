"use client";
import { useState, useEffect } from "react";
import styles from "./[Topbar].module.css";

export default function Topbar() {
  // 1. 修改為陣列解構 []
  const [lang, setLang] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };
  const handleSelectLang = (langArray) => {
    setLang(langArray);
    setIsOpen(false);
  };

  // 2. 使用 useEffect 確保只在瀏覽器端執行一次，避免無窮迴圈與 SSR 錯誤
  useEffect(() => {
    setLang(["zh-Hant", "繁中"]); // 3. 傳入字串，保持型態一致
  }, []);

  // 偵測狀態變化
  useEffect(() => {
    console.log(lang);
  }, [lang]);

  return (
    <div className={styles.container}>
      {/* 5. 修正 JSX 變數顯示語法 */}
      <div className={styles.current} onClick={toggleDropdown}>
        {lang[1]}
      </div>
      {isOpen && (
        <div className={styles.selector}>
          <div onClick={() => handleSelectLang(["en", "English"])}>English</div>
          <div onClick={() => handleSelectLang(["zh-Hant", "繁中"])}>繁中</div>
        </div>
      )}
    </div>
  );
}
