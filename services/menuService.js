"use client";
export const fetchItems = async (setMenu) => {
  const res = await fetch("/api/menu");
  const data = await res.json();
  setMenu(data);
  console.log(data.name);
};
