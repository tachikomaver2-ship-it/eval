import "./EmptyHint.css";

export function EmptyHint({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty-hint">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
