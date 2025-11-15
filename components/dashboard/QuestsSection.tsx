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
        className="w-full flex items-center justify-between px-2 py-2 hover:bg-slate-700 rounded text-sm transition-colors"
      >
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
            <span className="text-xs">✦</span>
          </div>
          <span>Quests</span>
        </div>
        {hasNew && (
          <span className="px-1.5 py-0.5 bg-blue-500 text-xs rounded font-semibold">
            NEW
          </span>
        )}
      </button>
    </div>
  );
}