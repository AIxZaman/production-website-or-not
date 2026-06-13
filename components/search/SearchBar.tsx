"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  filterSearchSuggestions,
  flattenSearchResults,
} from "@/lib/search";
import { cn } from "@/lib/utils";
import type { SearchSuggestion } from "@/types";

interface SearchBarProps {
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}

export default function SearchBar({
  variant = "desktop",
  onNavigate,
}: SearchBarProps) {
  const router = useRouter();
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  const grouped = filterSearchSuggestions(debouncedQuery);
  const flatResults = flattenSearchResults(grouped);
  const showDropdown = isOpen && (debouncedQuery.length > 0 || flatResults.length > 0);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    setHighlightIndex(-1);
  }, [debouncedQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigateTo = useCallback(
    (suggestion: SearchSuggestion) => {
      if (suggestion.href) {
        router.push(suggestion.href);
        setQuery("");
        setDebouncedQuery("");
        setIsOpen(false);
        onNavigate?.();
      }
    },
    [router, onNavigate],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightIndex((prev) =>
        prev < flatResults.length - 1 ? prev + 1 : 0,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightIndex((prev) =>
        prev > 0 ? prev - 1 : flatResults.length - 1,
      );
    } else if (event.key === "Enter" && highlightIndex >= 0) {
      event.preventDefault();
      navigateTo(flatResults[highlightIndex]);
    } else if (event.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  let flatIndex = -1;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative",
        variant === "desktop" ? "w-full max-w-xs" : "w-full",
      )}
    >
      <div className="relative">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search services, pages..."
          aria-label="Search"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-autocomplete="list"
          role="combobox"
          className={cn(
            "w-full rounded-xl border border-glass-border bg-glass-bg py-2.5 pl-10 pr-4",
            "text-sm text-foreground placeholder:text-muted",
            "outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/20",
          )}
        />
      </div>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute left-0 right-0 z-50 mt-2 origin-top overflow-hidden rounded-xl",
              "glass border border-glass-border shadow-xl shadow-black/20",
            )}
          >
            {flatResults.length === 0 ? (
              <p className="px-4 py-3 text-sm text-muted">
                No results — try Websites, Order, or Templates
              </p>
            ) : (
              <ul id={listboxId} role="listbox" className="max-h-72 overflow-y-auto py-2">
                {grouped.map((group) => (
                  <li key={group.category}>
                    <p className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                      {group.category}
                    </p>
                    <ul>
                      {group.items.map((item) => {
                        flatIndex += 1;
                        const currentIndex = flatIndex;
                        const isHighlighted = currentIndex === highlightIndex;

                        return (
                          <li key={`${group.category}-${item.label}`} role="option" aria-selected={isHighlighted}>
                            <button
                              type="button"
                              onClick={() => navigateTo(item)}
                              onMouseEnter={() => setHighlightIndex(currentIndex)}
                              className={cn(
                                "flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition-colors",
                                isHighlighted
                                  ? "bg-accent/15 text-foreground"
                                  : "text-foreground/80 hover:bg-accent/10",
                              )}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="h-4 w-4 shrink-0 text-muted"
                                aria-hidden="true"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                                />
                              </svg>
                              {item.label}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
