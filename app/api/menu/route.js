/** app/api/menu/route.js */

const mongoose = require("mongoose");
import { NextRequest, NextResponse } from "next/server";
import { Single } from "@/models/menu-model";
import { put } from "@vercel/blob";
import dbConnect from "@/lib/mongodb";

// const connectDB = async () => {
//   try {
//     await connectDB();
//     console.log("conneting to mongodb...TastyDB");
//   } catch (error) {
//     console.error("Database connection failed:", error.message);
//   }
// };

export async function GET() {
  try {
    await dbConnect();
    const fullMenu = await Single.find({});
    return NextResponse.json(fullMenu, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const formData = await req.formData();

    const name = formData.get("name");
    const price = formData.get("price");
    const description = formData.get("description") || "";
    const tag = formData.get("tag");
    const file = formData.get("image");

    //  在這裡加上 API 層面的 Schema 驗證
    // ==========================================

    // 檢查必填欄位
    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: "餐點名稱為必填欄位" },
        { status: 400 },
      );
    }

    if (!price) {
      return NextResponse.json(
        { error: "餐點價格為必填欄位" },
        { status: 400 },
      );
    }

    // 檢查價格格式與數值範圍
    const numericPrice = Number(price);
    if (isNaN(numericPrice) || numericPrice < 0) {
      return NextResponse.json(
        { error: "價格必須為大於或等於 0 的數字" },
        { status: 400 },
      );
    }

    // 檢查分類 (tag) 是否在合法的分類清單內
    const CATEGORIES = [
      "副餐",
      "主餐",
      "沙拉",
      "湯品",
      "飲品",
      "甜點",
      "招牌單點",
    ];
    if (tag && !CATEGORIES.includes(tag)) {
      return NextResponse.json(
        { error: "無效的餐點分類 (tag)" },
        { status: 400 },
      );
    }
    // ==========================================

    // 2. 處理 Vercel Blob 圖片上傳
    let uploadedImgUrl = "";
    console.log("--- 偵錯資訊 ---");
    if (file && file.size > 0) {
      console.log("前端傳來的檔案是否存在:", !!file);
      console.log("檔案大小:", file?.size);
      const blob = await put(`menus/${file.name}`, file, {
        access: "public",
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });
      uploadedImgUrl = blob.url;
      console.log("上傳後取得的網址 uploadedImgUrl:", uploadedImgUrl);
    }
    // 準備用來存放實體商品 _id 的變數
    let createdProductId = null;

    // 3. 依據 onModel 分流：先建立底層的實體商品
    // if (onModel === "Single") {
    let newSingle = new Single({
      name,
      price,
      description,
      tag,
      imgUrl: uploadedImgUrl,
    });
    const savedSingle = await newSingle.save();
    createdProductId = savedSingle._id; // 取得單點商品的 ID

    return NextResponse.json(
      {
        message: "成功存入 Single！",
        data: savedSingle,
      },
      { status: 201 },
    );
  } catch (error) {
    // console.error("MenuItem POST 失敗:", error);
    console.error("menu POST 失敗:", error);

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
