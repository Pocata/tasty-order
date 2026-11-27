/**api/login/route */
import { SignJWT } from "jose";
import { cookies } from "next/headers";

export async function POST(req) {
  //req is readablestream
  const { username, password } = await req.json();

  // 1. 這裡簡單模擬：帳號 admin / 密碼 1234
  if (username === "admin" && password === "1234") {
    //jose jwt signed secret key must be uint8array
    const secret = new TextEncoder().encode(process.env.JWT_SECRET_KEY);

    // 2. 製作 JWT Token
    const token = await new SignJWT({ username, role: "admin" })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("2h") // 2 小時後失效
      .sign(secret);

    // 3. 把 Token 塞進 Cookie (自動存在瀏覽器，且安全)
    (await cookies()).set("auth-token", token, {
      httpOnly: true, // 讓前端 JS 讀不到，防止 XSS 攻擊
      secure: process.env.NODE_ENV === "production",
    });

    return Response.json({ success: true });
  }

  return Response.json(
    { success: false, message: "帳號或密碼錯誤" },
    { status: 401 },
  );
}
