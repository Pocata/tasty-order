// test-blob.js
const { put } = require("@vercel/blob");
require("dotenv").config({ path: ".env.local" }); // 讀取環境變數

async function test() {
  console.log("目前讀到的 Token:", process.env.BLOB_READ_WRITE_TOKEN);
  try {
    const blob = await put("test.txt", "Hello World", { access: "public" });
    console.log("上傳成功！網址為:", blob.url);
  } catch (error) {
    console.error("終極測試失敗，錯誤原因:", error.message);
  }
}

test();
