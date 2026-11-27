// app/inline.app/[BranchName]/page.jsx
import OrderMenuClient from "./_components/OrderMenuClient";
import BranchShop from "@/public/BranchShop.json";
import CheckOut from "./_components/CheckOut";
// 處理 SSG（靜態生成）
export async function generateStaticParams() {
  //const branches = await fetch('...');
  // return branches.map(b => ({ BranchName: b.slug }));

  return BranchShop.map((branch) => ({
    BranchName: branch.BranchName, // 注意：大小寫要跟資料夾 [BranchName] 完全一致
  }));
}

export default async function OrderMenuPage({ params }) {
  // 在 Server 端直接解碼參數
  const { BranchName } = await params;
  const decodedBranchName = decodeURIComponent(BranchName);
  console.log(BranchName);

  return (
    <section>
      <p>Here is {decodedBranchName} Order menu page</p>
      {/* 把狀態管理交棒給 Client 元件 */}
      <OrderMenuClient BranchName={decodedBranchName} />
      {console.log(decodedBranchName)}
      <CheckOut BranchName={decodedBranchName} />
    </section>
  );
}
