// app/inline.app/[BranchName]/_components/OrderMenuClient.jsx
"use client";

import { useEffect, useState } from "react";
import { fetchItems } from "@/services/menuService";
import MenuSection from "./MenuSection";
import { Dialog } from "radix-ui";

export default function OrderMenuClient() {
  const [menu, setMenu] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null); //紀錄當前選中餐點

  useEffect(() => {
    fetchItems(setMenu);
  }, []);

  const handleOpenMenu = (item) => {
    setModalOpen(true);
    setSelectedItem(item);
  };

  return (
    <Dialog.Root open={modalOpen} onOpenChange={setModalOpen}>
      {/* 區塊：沙拉 */}
      <MenuSection
        title="人氣主餐&主廚沙拉"
        items={menu.filter((item) => item.tag === "沙拉")}
        onItemClick={handleOpenMenu}
      />

      {/* 區塊：招牌單點 */}
      <MenuSection
        title="招牌單點"
        items={menu.filter((item) => item.tag === "招牌單點")}
        onItemClick={handleOpenMenu}
      />
    </Dialog.Root>
  );
}
