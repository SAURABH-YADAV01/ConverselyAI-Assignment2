import { useEffect, useState } from "react";
import { fetchBooksByQuery, fetchBooksBySubject } from "../lib/api";
import { FALLBACK_BOOKS } from "../lib/fallbackBooks";

const INITIAL_STATE = {
  books: [],
  totalResults: 0,
  isLoading: true,
  isError: false,
  errorMessage: "",
  activeMode: "subject",
  isFallback: false,
};

export function useBookExplorer({ query, subject }) {
  const [state, setState] = useState(INITIAL_STATE);

  useEffect(() => {
    const controller = new AbortController();
    const trimmedQuery = query.trim();
    const activeMode = trimmedQuery ? "search" : "subject";

    async function loadBooks() {
      setState((currentState) => ({
        ...currentState,
        isLoading: true,
        isError: false,
        errorMessage: "",
        activeMode,
      }));

      try {
        const payload = trimmedQuery
          ? await fetchBooksByQuery(trimmedQuery, controller.signal)
          : await fetchBooksBySubject(subject, controller.signal);

        setState({
          books: payload.items,
          totalResults: payload.totalResults,
          isLoading: false,
          isError: false,
          errorMessage: "",
          activeMode,
          isFallback: false,
        });
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        const normalizedQuery = trimmedQuery.toLowerCase();
        const fallbackItems = FALLBACK_BOOKS.filter((book) => {
          if (!normalizedQuery) {
            return true;
          }

          const haystack = [
            book.title,
            ...book.authors,
            ...book.subjects,
          ]
            .join(" ")
            .toLowerCase();

          return haystack.includes(normalizedQuery);
        });

        setState({
          books: fallbackItems,
          totalResults: fallbackItems.length,
          isLoading: false,
          isError: false,
          errorMessage:
            "Live API is unavailable right now, so a built-in curated collection is being shown instead.",
          activeMode,
          isFallback: true,
        });
      }
    }

    loadBooks();

    return () => controller.abort();
  }, [query, subject]);

  return state;
}
