"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronUp, ChevronDown, X } from "lucide-react";
import { useEditorStore } from "@/store/editor-store";

function mockMatchCount(query: string, pageCount: number): number {
  if (!query.trim()) return 0;
  let h = 0;
  for (let i = 0; i < query.length; i++) h = (h * 31 + query.charCodeAt(i)) >>> 0;
  return (h % (pageCount * 3 + 5)) + 1;
}

export function PdfSearchPanel({ pageCount }: { pageCount: number }) {
  const { searchOpen, searchQuery, setSearchQuery, toggleSearch } = useEditorStore();
  const [matchIndex, setMatchIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const matchCount = mockMatchCount(searchQuery, pageCount);
  const safeIndex = matchCount > 0 ? (matchIndex % matchCount) + 1 : 0;

  React.useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 80);
    else setMatchIndex(0);
  }, [searchOpen]);

  React.useEffect(() => { setMatchIndex(0); }, [searchQuery]);

  function prev() { setMatchIndex((i) => (i - 1 + matchCount) % matchCount); }
  function next() { setMatchIndex((i) => (i + 1) % matchCount); }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") { toggleSearch(); }
    if (e.key === "Enter") { e.shiftKey ? prev() : next(); }
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 44, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border-b border-border bg-canvas-elevated/95 backdrop-blur-sm"
        >
          <div className="flex h-11 items-center gap-2 px-4">
            <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />

            <input
              ref={inputRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={onKey}
              placeholder="Search in document…"
              className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground/50 outline-none"
            />

            {searchQuery && (
              <span className="shrink-0 text-[10px] text-muted-foreground">
                {matchCount > 0 ? `${safeIndex} of ${matchCount}` : "No results"}
              </span>
            )}

            <div className="flex items-center gap-0.5">
              <button
                onClick={prev}
                disabled={!searchQuery || matchCount === 0}
                className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
              >
                <ChevronUp className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={next}
                disabled={!searchQuery || matchCount === 0}
                className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              onClick={toggleSearch}
              className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
