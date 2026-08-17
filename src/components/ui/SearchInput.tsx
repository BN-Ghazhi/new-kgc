"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label: string;
  id: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
  label,
  id,
}: SearchInputProps) {
  return (
    <div className="relative w-full">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
        aria-hidden
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-control border border-grey-light bg-white py-3 pl-11 pr-4 text-sm text-text-dark placeholder:text-text-muted shadow-xs transition-[border-color,box-shadow] duration-300 ease-out-soft hover:border-primary/40 focus:border-primary focus:shadow-md"
      />
    </div>
  );
}
