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

export default function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
