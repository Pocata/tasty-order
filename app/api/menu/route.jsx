/** app/api/menu/route.js */

import { useRouter } from "next/router";
const mongoose = require("mongoose");
import { NextRequest, NextResponse } from "next/server";
import { Menu, Single, Combo } from "@/models/Menu";
import { put } from "@vercel/blob";
import connectDB from '../../lib/mongodb.dbConnect
const connectDB = async () => {
  try {
    await connectDB();
    console.log("conneting to mongodb...TastyDB");
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

export async function GET() {
  try {
    await connectDB();
    const fullMenu = await Menu.find({}).populate("content").exec();
    return NextResponse.json(fullMenu, { status: 200 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const formData = await req.formData();
   
    const onModel = formData.get("onModel");
    const name = formData.get("name");
    const price = formData.get("price");
    const description = formData.get("description") || "";
    const tag = formData.get("tag");
    const file = formData.get("image");
// 2. 處理 Vercel Blob 圖片上傳
    let uploadedImgUrl = "";
    if (file && file.size > 0) {
      const blob = await put(`menus/${file.name}`, file, {
        access: "public",
      });
      uploadedImgUrl = blob.url;
    }
// 準備用來存放實體商品 _id 的變數
    let createdProductId = null;

    // 3. 依據 onModel 分流：先建立底層的實體商品
    if (onModel === "Single") {
      const newSingle = new Single({
        name,
        price,
        description,
        tag,
        imgUrl: uploadedImgUrl,
      });
      const savedSingle = await newSingle.save();
      createdProductId = savedSingle._id; // 取得單點商品的 ID

    } else if (onModel === "Combo") {
      // 如果是套餐，前端需要傳入預先選好的副餐與飲品 ID
      const sideId = formData.get("sideId");
      const drinkId = formData.get("drinkId");

      const newCombo = new Combo({
        name,
        price,
        description,
        imgUrl: uploadedImgUrl,
        details: {
          side: sideId ? new mongoose.Types.ObjectId(sideId) : undefined,
          drink: drinkId ? new mongoose.Types.ObjectId(drinkId) : undefined,
        },
      });
      const savedCombo = await newCombo.save();
      createdProductId = savedCombo._id; // 取得套餐商品的 ID
      
    } else {
      return NextResponse.json({ error: "無效的 onModel 類型" }, { status: 400 });
    }

    // 4.  最終核心：建立並存入 MenuItem 殼層
    // 把實體商品的類型與 ID 封裝進去
    const newMenuItem = new MenuItem({
      onModel: onModel,         // 存入 "Single" 或 "Combo"
      content: createdProductId // 存入剛剛上方拿到的實體商品 _id
    });

    const savedMenuItem = await newMenuItem.save();

    // 5. 回傳成功建立的 MenuItem
    return NextResponse.json({ 
      message: "成功存入 MenuItem！", 
      data: savedMenuItem 
    }, { status: 201 });

  } catch (error) {
    console.error("MenuItem POST 失敗:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
