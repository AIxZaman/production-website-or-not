import { SEARCH_HREF_MAP, SEARCH_SUGGESTIONS } from "@/lib/constants";
import type { GroupedSearchResults, SearchSuggestion } from "@/types";

const MAX_RESULTS = 8;

function toSuggestion(label: string, category: string): SearchSuggestion {
  return {
    label,
    category,
    href: SEARCH_HREF_MAP[label] ?? "/services",
  };
}

export function filterSearchSuggestions(query: string): GroupedSearchResults[] {
  const normalized = query.trim().toLowerCase();
  let remaining = MAX_RESULTS;
  const grouped: GroupedSearchResults[] = [];

  for (const group of SEARCH_SUGGESTIONS) {
    if (remaining <= 0) break;

    const matches = group.items
      .filter((item) => !normalized || item.toLowerCase().includes(normalized))
      .slice(0, remaining)
      .map((item) => toSuggestion(item, group.category));

    if (matches.length > 0) {
      grouped.push({ category: group.category, items: matches });
      remaining -= matches.length;
    }
  }

  return grouped;
}

export function flattenSearchResults(
  grouped: GroupedSearchResults[],
): SearchSuggestion[] {
  return grouped.flatMap((group) => group.items);
}
