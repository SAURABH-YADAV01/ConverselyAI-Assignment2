const SEARCH_LIMIT = 12;
const SUBJECT_LIMIT = 12;

function mapBook(doc) {
  const coverId = doc.cover_i || doc.cover_id;

  return {
    key: doc.key || `${doc.title}-${doc.first_publish_year || "na"}`,
    title: doc.title || "Untitled",
    authors: doc.author_name || [],
    coverUrl: coverId
      ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
      : null,
    firstPublishYear: doc.first_publish_year || doc.first_publish_date || null,
    editionCount: doc.edition_count || 0,
    languageCount: doc.language?.length || 0,
    subjects: (doc.subject || []).slice(0, 3),
  };
}

async function requestJson(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export async function fetchBooksByQuery(query, signal) {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=${SEARCH_LIMIT}`;
  const data = await requestJson(url, signal);

  return {
    items: (data.docs || []).map(mapBook),
    totalResults: data.numFound || 0,
  };
}

export async function fetchBooksBySubject(subject, signal) {
  const url = `https://openlibrary.org/subjects/${encodeURIComponent(subject)}.json?limit=${SUBJECT_LIMIT}`;
  const data = await requestJson(url, signal);

  return {
    items: (data.works || []).map(mapBook),
    totalResults: data.work_count || data.works?.length || 0,
  };
}
