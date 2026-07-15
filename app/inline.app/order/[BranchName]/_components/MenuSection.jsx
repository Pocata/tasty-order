// app/inline.app/[BranchName]/_components/MenuSection.jsx
import MenuItem from "./MenuItem";

export default function MenuSection({ title, items, onItemClick }) {
  if (items.length === 0) return null;

  return (
    <section style={{ marginBottom: "2rem" }}>
      <h3>{title}</h3>
      {items.map((item) => (
        <MenuItem
          key={item.id || item.name} // 建議用 item.id 替代 index
          item={item}
          onClick={onItemClick}
        />
      ))}
    </section>
  );
}
