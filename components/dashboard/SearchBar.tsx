"use client";

import React from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch?: () => void;
  placeholder?: string;
}

export default function SearchBar({
  onSearch,
  placeholder = "Find or start a conversation",
}: SearchBarProps) {
  return (
    <div className="px-2.5 pt-4 pb-2">
      <button
        onClick={onSearch}
        className="w-full px-2 py-1.5 bg-[#1e1f22] hover:bg-[#202225] rounded text-sm text-[#949ba4] hover:text-[#dbdee1] text-left transition-colors flex items-center gap-2 border border-[#1e1f22] hover:border-[#040405]"
      >
        <Search className="w-4 h-4 flex-shrink-0" />
        <span className="truncate">{placeholder}</span>
      </button>
    </div>
  );
}