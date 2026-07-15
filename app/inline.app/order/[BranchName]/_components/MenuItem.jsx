// app/inline.app/[BranchName]/_components/MenuItem.jsx

export default function MenuItem({ item, onClick }) {
  return (
    <article
      onClick={onClick}
      style={{
        boxShadow: "",
        justifyContent: "space-between",
        paddingLeft: "10px",
        width: "558px",
        display: "flex",
        cursor: "pointer",
        border: "1px solid #eee",
        margin: "10px 0",
      }}
    >
      <div
        style={{
          width: "366px",
        }}
      >
        <p>
          <strong>{item.name}</strong>
        </p>
        <p>{item.description}</p>

        <button
          onClick={(e) => {
            e.stopPropagation(); // 防止點擊按鈕時觸發兩次彈窗
            onClick();
          }}
          style={{ borderStyle: "none" }}
        >
          <div
            style={{
              backgroundColor: "orange",
              width: "24px",
              height: "24px",
              alignContent: "center",
            }}
          >
            <span style={{ fontSize: "23px" }}>+</span>
          </div>
        </button>
        <span style={{ paddingLeft: "10px" }}>NT${item.price}</span>
      </div>
      <img
        src={item.imgUrl}
        alt={item.tag}
        style={{
          width: "222px",
          height: "222px",
        }}
      />
    </article>
  );
}
