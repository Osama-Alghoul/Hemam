"use client";

import { useDebounce } from "@/hooks/useDebounce";
import { searchGlobal } from "@/lib/api";
import { Search as SearchResult } from "@/types/search";
import { Search, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { Input } from "../ui/input";
import { getLocalizedContent } from "@/lib/utils";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    const fetchResults = async () => {
      if (!debouncedQuery.trim()) {
        setResults(null);
        return;
      }

      setIsLoading(true);
      try {
        const data = await searchGlobal(debouncedQuery);
        setResults(data);
        setShowResults(true);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, [debouncedQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="bg-gray-100 flex gap-4 items-center rounded-sm px-2">
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
        ) : (
          <Search className="text-gray-400" />
        )}
        <Input
          className="border-none focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none bg-transparent"
          placeholder="بحث..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value) setShowResults(true);
          }}
          onFocus={() => {
            if (results) setShowResults(true);
          }}
        />
      </div>

      {showResults && (query || results) && (
        <div className="absolute top-full right-0 w-full mt-2 bg-white rounded-md shadow-lg border border-gray-100 max-h-96 overflow-y-auto z-50">
          {isLoading && !results && (
            <div className="p-4 text-center text-gray-500">جاري البحث...</div>
          )}

          {!isLoading &&
            results &&
            !results.annual_programs?.length &&
            !results.projects?.length &&
            !results.camps?.length && (
              <div className="p-4 text-center text-gray-500">لا توجد نتائج</div>
            )}

          {results?.annual_programs && results.annual_programs.length > 0 && (
            <div className="p-2">
              <h3 className="text-xs font-semibold text-gray-500 mb-2 px-2">
                البرامج السنوية
              </h3>
              {results.annual_programs.map((program) => (
                <Link
                  key={program.id}
                  href={`/programs/annual/${program.id}`}
                  className="block px-2 py-2 hover:bg-gray-50 rounded-sm text-sm"
                  onClick={() => setShowResults(false)}
                >
                  {getLocalizedContent(program.title)}
                </Link>
              ))}
            </div>
          )}

          {results?.projects && results.projects.length > 0 && (
            <div className="p-2 border-t border-gray-100">
              <h3 className="text-xs font-semibold text-gray-500 mb-2 px-2">
                المشاريع
              </h3>
              {results.projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/programs/projects/${project.id}`}
                  className="block px-2 py-2 hover:bg-gray-50 rounded-sm text-sm"
                  onClick={() => setShowResults(false)}
                >
                  {getLocalizedContent(project.title)}
                </Link>
              ))}
            </div>
          )}

          {results?.camps && results.camps.length > 0 && (
            <div className="p-2 border-t border-gray-100">
              <h3 className="text-xs font-semibold text-gray-500 mb-2 px-2">
                المخيمات
              </h3>
              {results.camps.map((camp) => (
                <Link
                  key={camp.id}
                  href={`/camps/open/${camp.id}`}
                  className="block px-2 py-2 hover:bg-gray-50 rounded-sm text-sm"
                  onClick={() => setShowResults(false)}
                >
                  {getLocalizedContent(camp.title)}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
