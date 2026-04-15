export function SearchBar({
  query,
  subject,
  subjects,
  onQueryChange,
  onSubjectChange,
}) {
  return (
    <div className="control-panel">
      <label className="field-group">
        <span>Search books</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Try modernism, space, folklore..."
        />
      </label>

      <label className="field-group">
        <span>Curated shelf</span>
        <select value={subject} onChange={(event) => onSubjectChange(event.target.value)}>
          {subjects.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
