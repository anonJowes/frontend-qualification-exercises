"use client";

import { graphqlRequest } from "../lib/graphqlClient";
import { SEARCH_MEMBERS_BY_NAME } from "../queries/members";
import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (search.trim()) {
      setLoading(true);
      try {
        const data = await graphqlRequest<{ membersByName: any[] }>(
          SEARCH_MEMBERS_BY_NAME,
          { search }
        );
        setResults(data.membersByName || []);
      } catch (err: any) {
        console.error("Search error:", err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="relative flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Search by name..."
        className="flex-1 px-4 py-2 border rounded-lg"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        onClick={handleSearch}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Searching..." : "Search"}
      </button>

      {results.length > 0 && (
        <ul className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow p-2 w-full z-10">
          {results.map((m) => (
            <li key={m.id} className="p-2 hover:bg-gray-100 rounded cursor-pointer">
              {m.name} - {m.emailAddress}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
