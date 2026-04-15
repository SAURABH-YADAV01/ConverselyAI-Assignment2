export function StatusView({ title, message, tone = "neutral" }) {
  return (
    <div className={`status-view ${tone}`}>
      <div className="status-pulse" />
      <div>
        <h3>{title}</h3>
        <p>{message}</p>
      </div>
    </div>
  );
}
