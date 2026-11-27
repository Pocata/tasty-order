// src/proxy.ts
// import { nextProxy } from "next/server";
// import { handleIntl } from "./proxy/intl";
// import { handleAuth } from "./proxy/auth";

// export default nextProxy({
//   async handle(request) {
//     // 1. 先跑多國語言
//     const intlResult = await handleIntl(request);
//     if (intlResult) return intlResult; // 有重寫或轉址，直接攔截回傳

//     // 2. 再跑身份驗證
//     const authResult = await handleAuth(request);
//     if (authResult) return authResult; // 有攔截（去登入頁），直接回傳

//     // 3. 兩關都過了，正式放行給後端網頁
//     return nextProxy.next();
//   },
// });

// export const config = {
//   // 排除靜態檔案，避免每個圖片都跑一次驗證
//   matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
// };

import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
// import { checkIsOnDemandRevalidate } from "next/dist/server/api-utils";
// import { isValid } from "date-fns";

const secret = new TextEncoder().encode(process.env.JWT_SECRET_KEY);
/**檢查用函式 */
async function checkAuthToken(req) {
  console.log("HIT:", req.nextUrl.pathname);

  const token = req.cookies.get("auth-token")?.value;
  if (!token) return false;

  try {
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

const routeHandlers = [
  {
    prefix: "/inline.app/user",
    handler: async (req) => {
      const isValid = await checkAuthToken(req);
      if (!isValid) {
        return NextResponse.redirect(new URL("/inline.app/login", req.url));
      }
      return NextResponse.next();
    },
    // 未來有其他路由需要不同邏輯，只要在這裡加一組即可：
    // {
    //   prefix: "/admin",
    //   handler: async (req) => { ... },
    // },
  },
];

export function proxy(req) {
  const { pathname } = req.nextUrl;

  const matched = routeHandlers.find((item) =>
    pathname.startsWith(item.prefix),
  );
  if (matched) {
    return matched.handler(req);
  }

  return NextResponse.next();
}

export const config = {
  // matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
  matcher: [
    "/inline.app/user",
    // 之後有其他需要攔截的區塊再加進來，例如：
    // "/admin/:path*",
  ],
};
