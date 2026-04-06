export function Badge({ label, colorClass, title, small }) {
  return (
    <span
      className={`badge ${colorClass || ""} ${small ? "badge-sm" : ""}`}
      title={title}
    >
      {label}
    </span>
  );
}
