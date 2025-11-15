"use client";

import React from "react";
import { Users } from "lucide-react";

type FriendsTab = "online" | "all" | "pending" | "blocked";

interface FriendsNavigationProps {
  activeTab: FriendsTab;
  onTabChange: (tab: FriendsTab) => void;
  onAddFriendClick: () => void;
}

export default function FriendsNavigation({
  activeTab,
  onTabChange,
  onAddFriendClick,
}: FriendsNavigationProps) {
  const tabs: { id: FriendsTab; label: string }[] = [
    { id: "online", label: "Online" },
    { id: "all", label: "All" },
    { id: "pending", label: "Pending" },
    { id: "blocked", label: "Blocked" },
  ];

  return (
    <div className="h-12 bg-slate-800 border-b border-slate-700 flex items-center px-4">
      <div className="flex items-center space-x-4">
        <Users className="w-5 h-5 text-gray-400" />
        <span className="font-semibold">Friends</span>
      </div>
      <div className="flex items-center space-x-6 ml-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-slate-700 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
        <button
          onClick={onAddFriendClick}
          className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm font-medium transition-colors"
        >
          Add Friend
        </button>
      </div>
    </div>
  );
}