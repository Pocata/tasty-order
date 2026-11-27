/**app/api/order/route */
const mongoose = require("mongoose");

import { NextRequest, NextResponse } from "next/server";
import { Order } from "@/models/order-model";
import dbConnect from "@/lib/mongodb";

export async function GET(req) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const branch = searchParams.get("branch");
    const date = searchParams.get("date");
    const status = searchParams.get("status");
    // 💡 根據是否有 branch 動態決定查詢條件
    // 如果有 branch 就只抓該分店，沒有就抓全部 ({})
    const query = {};

    if (branch) {
      query.branch = branch;
    }

    if (status) {
      query.status = status;
    }
    if (date) {
      query.date = date;
    }

    const orders = await Order.find(query).sort({ createdAt: -1 });
    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    console.error("GET orders 失敗:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export async function POST(req) {
  try {
    await dbConnect();

    // 💡 1. 正確從 Request 讀取 JSON 資料
    const body = await req.json();
    const { orderData } = body;

    if (!orderData) {
      return NextResponse.json({ error: "缺少訂單資料" }, { status: 400 });
    }

    const { branch, date, time, cart, totalPrice, contactInfo } = orderData;

    // 💡 2. 建立新訂單實例（將最上層與 contactInfo 攤平對應到 Mongoose Schema）
    const newOrder = new Order({
      branch,
      date,
      time,
      cart,
      total_price: totalPrice, // 对应 model 里的 total_price
      needCutlery: contactInfo.needCutlery,
      name: contactInfo.name,
      gender: contactInfo.gender,
      phone: contactInfo.phone,
      email: contactInfo.email,
      note: contactInfo.note,
      invoiceType: contactInfo.invoiceType,
      agreedRule: contactInfo.agreedRule,
      agreedPromo: contactInfo.agreedPromo,
    });

    const savedOrder = await newOrder.save();
    const createdOrderId = savedOrder._id;

    return NextResponse.json(
      { message: "訂單建立成功！", orderId: createdOrderId },
      { status: 201 },
    );
  } catch (error) {
    console.error("建立訂單失敗:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
