"use client";
import React from 'react';
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FilterDropdown({
  label,
  options,
  onSelect,
}: {
  label: string;
  options: string[];
  onSelect: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 bg-[var(--surface)] text-sm text-[var(--text-secondary)] rounded-md border border-gray-700 hover:border-gray-500"
      >
        {label}
        <ChevronDown size={16} />
      </button>

      {open && (
        <ul className="absolute mt-2 w-48 bg-[var(--surface)] rounded-md shadow-lg border border-gray-700 z-10">
          {options.map((opt) => (
            <li
              key={opt}
              className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-[var(--text-primary)]"
              onClick={() => {
                onSelect(opt);
                setOpen(false);
              }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
