"use client";

import React from "react";

interface QuestsSectionProps {
  onClick?: () => void;
  hasNew?: boolean;
}

export default function QuestsSection({
  onClick,
  hasNew = true,
}: QuestsSectionProps) {
  return (
    <div className="px-2 py-1">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-2 py-1.5 hover:bg-[#404249] rounded text-sm transition-colors group"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#5865f2] to-[#7289da] rounded-lg flex items-center justify-center flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" className="fill-white">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <span className="font-medium text-[#f2f3f5]">Quests</span>
        </div>
        {hasNew && (
          <span className="px-2 py-0.5 bg-[#5865f2] text-white text-[11px] rounded font-bold uppercase tracking-wider">
            New
          </span>
        )}
      </button>
    </div>
  );
}