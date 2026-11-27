// app/inline.app/[BranchName]/_components/MenuItem.jsx

export default function MenuItem({ item, onClick }) {
  return (
    <article
      onClick={() => onClick(item)}
      className="w-full max-w-[520px] flex justify-between items-center border border-[#eee]  p-4 bg-white cursor-pointer hover:shadow-md transition-shadow my-[10px]"
    >
      {/* 左側文字與按鈕區塊 */}
      <div className="flex flex-col justify-between flex-1 pr-4">
        <div>
          <p className="font-bold text-base text-gray-900 mb-1">{item.name}</p>
          <p className="text-xs text-gray-500 mb-4 line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* 按鈕與價格區塊（維持原本順序：按鈕在前，價格在後） */}
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation(); // 防止點擊按鈕時觸發兩次彈窗
              onClick(item);
            }}
            style={{ borderStyle: "none" }}
            className="cursor-pointer"
          >
            <div
              style={{
                backgroundColor: "orange",
                width: "24px",
                height: "24px",
                justifyContent: "center",
                display: "flex",
                alignItems: "center",
              }}
            >
              <span
                className="leading-none text-white font-bold"
                style={{ fontSize: "20px", textAlign: "center" }}
              >
                +
              </span>
            </div>
          </button>

          <span className="font-bold text-sm text-gray-800">
            NT${item.price}
          </span>
        </div>
      </div>

      {/* 右側圖片區塊：限制適當大小並防止被擠壓變形 */}
      <div className="w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] flex-shrink-0">
        <img
          src={item.imgUrl}
          alt={item.tag}
          className="w-full h-full object-cover "
        />
      </div>
    </article>
  );
}
