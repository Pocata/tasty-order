/**app/api/logout/route.jsx */
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete("auth-token");

    return NextResponse.json(
      { success: true, message: "已成功登出" },
      { status: 200 },
    );
  } catch (error) {
    console.error("logout error:", error);
    return NextResponse.json(
      { success: false, message: "登出失敗" },
      { status: 500 },
    );
  }
}
