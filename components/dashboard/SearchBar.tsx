"use client";

import React from "react";

interface SearchBarProps {
  onSearch?: () => void;
  placeholder?: string;
}

export default function SearchBar({
  onSearch,
  placeholder = "Find or start a conversation",
}: SearchBarProps) {
  return (
    <div className="p-2">
      <button
        onClick={onSearch}
        className="w-full px-2 py-1.5 bg-slate-900 rounded text-sm text-gray-400 hover:text-gray-200 text-left transition-colors"
      >
        {placeholder}
      </button>
    </div>
  );
}