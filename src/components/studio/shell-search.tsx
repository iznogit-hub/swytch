"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export function ShellSearch() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const params = useSearchParams();
  const urlQuery = pathname === "/search" ? params.get("q") ?? "" : "";
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  return (
    <form className="st-search" role="search" action="/search">
      <label className="sr-only" htmlFor="site-search">
        Search books, authors, and moods
      </label>
      <input
        id="site-search"
        name="q"
        type="search"
        value={query}
        placeholder="Search books, authors, moods"
        autoComplete="off"
        onChange={(event) => {
          const next = event.target.value;
          setQuery(next);
          if (pathname === "/search") {
            const href = next.trim() ? `/search?q=${encodeURIComponent(next.trim())}` : "/search";
            router.replace(href);
          }
        }}
      />
    </form>
  );
}
