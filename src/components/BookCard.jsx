const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #113946, #4f6f52)",
  "linear-gradient(135deg, #7c2d12, #d97706)",
  "linear-gradient(135deg, #1d4ed8, #0891b2)",
  "linear-gradient(135deg, #5b21b6, #db2777)",
];

function pickGradient(seed) {
  let total = 0;
  for (const char of seed) {
    total += char.charCodeAt(0);
  }

  return FALLBACK_GRADIENTS[total % FALLBACK_GRADIENTS.length];
}

export function BookCard({ book }) {
  return (
    <article className="book-card">
      <div
        className="book-cover"
        style={!book.coverUrl ? { backgroundImage: pickGradient(book.title) } : undefined}
      >
        {book.coverUrl ? (
          <img src={book.coverUrl} alt={`Cover of ${book.title}`} loading="lazy" />
        ) : (
          <div className="cover-fallback">
            <span>Open Library</span>
            <strong>{book.title}</strong>
          </div>
        )}
      </div>

      <div className="book-body">
        <div className="book-meta">
          <span>{book.firstPublishYear || "Unknown year"}</span>
          <span>{book.editionCount} editions</span>
          <span>{book.languageCount} languages</span>
        </div>

        <h3>{book.title}</h3>
        <p className="author-line">
          {book.authors.length ? book.authors.join(", ") : "Author information unavailable"}
        </p>

        <div className="subject-tags">
          {book.subjects.length ? (
            book.subjects.map((subject) => <span key={subject}>{subject}</span>)
          ) : (
            <span>General collection</span>
          )}
        </div>
      </div>
    </article>
  );
}
