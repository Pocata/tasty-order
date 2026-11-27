// app/inline.app/[BranchName]/_components/MenuSection.jsx
import MenuItem from "./MenuItem";

export default function MenuSection({ title, items, onItemClick, id }) {
  if (items.length === 0) return null;

  return (
    <section
      id={id}
      className="w-full p-6  bg-white "
      style={{ marginBottom: "2rem" }}
    >
      <h3>{title}</h3>
      <article className="grid grid-cols-1 sm:grid-cols-2 gap-4 justify-items-center">
        {items.map((item) => (
          <MenuItem
            key={item.id || item.name} // 建議用 item.id 替代 index
            item={item}
            onClick={() => onItemClick(item)}
          />
        ))}
      </article>
    </section>
  );
}
