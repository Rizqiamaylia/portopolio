export function SectionHeader({ eyebrow, title, action = null }) {
  return (
    <div className="sec-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="sec-title">{title}</h2>
      </div>
      {action}
    </div>
  );
}
