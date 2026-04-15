import { startTransition, useDeferredValue, useState } from "react";
import { BookGrid } from "./components/BookGrid";
import { EmptyState } from "./components/EmptyState";
import { Header } from "./components/Header";
import { InsightPanel } from "./components/InsightPanel";
import { SearchBar } from "./components/SearchBar";
import { StatusView } from "./components/StatusView";
import { useBookExplorer } from "./hooks/useBookExplorer";

const SUBJECTS = [
  { label: "Architecture", value: "architecture" },
  { label: "Science Fiction", value: "science_fiction" },
  { label: "History", value: "history" },
  { label: "Art", value: "art" },
];

export default function App() {
  const [query, setQuery] = useState("design");
  const [subject, setSubject] = useState(SUBJECTS[0].value);
  const deferredQuery = useDeferredValue(query);

  const {
    books,
    isLoading,
    isError,
    errorMessage,
    totalResults,
    activeMode,
    isFallback,
  } =
    useBookExplorer({
      query: deferredQuery,
      subject,
    });

  const averageYear = books.length
    ? Math.round(
        books.reduce((sum, book) => sum + (book.firstPublishYear || 0), 0) /
          books.length,
      )
    : null;

  const authors = new Set(
    books.flatMap((book) => book.authors.filter(Boolean)),
  ).size;

  const insights = [
    {
      label: "Results",
      value: totalResults?.toLocaleString() ?? "0",
      hint: activeMode === "search" ? "Search matches" : "Curated shelf",
    },
    {
      label: "Visible Cards",
      value: books.length.toLocaleString(),
      hint: "Rendered in the current viewport list",
    },
    {
      label: "Unique Authors",
      value: authors.toLocaleString(),
      hint: "Across fetched records",
    },
    {
      label: "Avg. First Publish",
      value: averageYear || "N/A",
      hint: "Quick era snapshot",
    },
  ];

  return (
    <div className="app-shell">
      <div className="background-orb orb-left" />
      <div className="background-orb orb-right" />

      <main className="app-frame">
        <Header />

        <section className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Interactive Data Explorer</p>
            <h1>Book Atlas turns public API data into a crafted discovery flow.</h1>
            <p className="hero-text">
              Browse a curated subject shelf or search Open Library in real time.
              The UI stays responsive, the states are explicit, and every piece of
              the app is split into focused modules.
            </p>
          </div>

          <SearchBar
            query={query}
            subject={subject}
            subjects={SUBJECTS}
            onQueryChange={(nextValue) => {
              startTransition(() => {
                setQuery(nextValue);
              });
            }}
            onSubjectChange={setSubject}
          />
        </section>

        <InsightPanel insights={insights} />

        <section className="results-panel">
          <div className="results-header">
            <div>
              <p className="section-kicker">
                {activeMode === "search" ? "Live Search Mode" : "Subject Shelf Mode"}
              </p>
              <h2>Results curated for fast scanning</h2>
            </div>
            <p className="results-note">
              Search terms fetch from the API; clearing the field falls back to the
              selected subject collection.
            </p>
          </div>

          {!isLoading && isFallback && (
            <StatusView
              title="Showing curated backup data"
              message={errorMessage}
              tone="warning"
            />
          )}

          {isLoading && (
            <StatusView
              title="Loading books"
              message="Pulling fresh records from Open Library and arranging them into cards."
            />
          )}

          {!isLoading && isError && (
            <StatusView
              title="Could not load data"
              message={errorMessage}
              tone="error"
            />
          )}

          {!isLoading && !isError && books.length === 0 && (
            <EmptyState
              title="No matches found"
              message="Try a broader keyword like design, cinema, mythology, or reset to the curated shelf."
            />
          )}

          {!isLoading && !isError && books.length > 0 && <BookGrid books={books} />}
        </section>
      </main>
    </div>
  );
}
