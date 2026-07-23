"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

interface PropertySearchProps {
    onSearch: (query: string) => void;
    placeholder?: string;
}

export default function PropertySearch({
    onSearch,
    placeholder = "Search by title, city, locality or address...",
}: PropertySearchProps) {

    const [query, setQuery] = useState("");

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value;

        setQuery(value);
        onSearch(value);
    }

    function clearSearch() {
        setQuery("");
        onSearch("");
    }

    return (
        <div className="relative w-full">

            <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
                type="text"
                value={query}
                onChange={handleChange}
                placeholder={placeholder}
                className="w-full rounded-2xl border border-slate-300 bg-white py-4 pl-14 pr-14 text-slate-700 shadow-sm outline-none transition focus:border-violet-600 focus:ring-4 focus:ring-violet-100"
            />

            {query && (
                <button
                    onClick={clearSearch}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                >
                    <X size={20} />
                </button>
            )}

            {/*
            ==========================================================

            BACKEND IMPLEMENTATION

            Current:
                Calls onSearch() on every keystroke.

            Future Improvements:

            - Debounce input (300-500ms)
            - Sync search query with URL
            - Preserve search on page refresh

            Example:

            GET /properties?search=guwahati

            or

            GET /properties?query=2bhk

            ==========================================================
            */}

        </div>
    );
}