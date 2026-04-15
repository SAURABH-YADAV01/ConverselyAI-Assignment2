export function InsightPanel({ insights }) {
  return (
    <section className="insight-grid">
      {insights.map((insight) => (
        <article className="insight-card" key={insight.label}>
          <p>{insight.label}</p>
          <strong>{insight.value}</strong>
          <span>{insight.hint}</span>
        </article>
      ))}
    </section>
  );
}
