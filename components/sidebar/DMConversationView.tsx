"use client";

import React from "react";

interface DMConversationViewProps {
  friendName: string;
  friendAvatar: string;
}

export default function DMConversationView({
  friendName,
  friendAvatar,
}: DMConversationViewProps) {
  return (
    <div className="p-4">
      <div className="text-center text-gray-400">
        <div className="w-20 h-20 rounded-full bg-slate-700 mx-auto mb-4 flex items-center justify-center text-4xl">
          {friendAvatar}
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">{friendName}</h2>
        <p className="text-sm">
          This is the beginning of your direct message history with{" "}
          {friendName}
        </p>
      </div>
    </div>
  );
}