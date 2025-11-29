"use client";

import React from "react";

interface Friend {
  id: number;
  name: string;
  avatar: string;
  status: "online" | "idle" | "dnd" | "offline";
}

interface FrequentFriendsProps {
  friends: Friend[];
  onFriendClick?: (friendId: number) => void;
}

const getStatusColor = (status: Friend["status"]) => {
  switch (status) {
    case "online":
      return "bg-[#23a559]";
    case "idle":
      return "bg-[#f0b232]";
    case "dnd":
      return "bg-[#f23f43]";
    case "offline":
      return "bg-[#80848e]";
    default:
      return "bg-[#80848e]";
  }
};

export default function FrequentFriends({
  friends,
  onFriendClick,
}: FrequentFriendsProps) {
  if (friends.length === 0) return null;

  return (
    <div className="px-2 py-2 border-b border-[#1e1f22]">
      <div className="flex items-center gap-1 px-2 mb-2">
        <span className="text-[11px] text-[#949ba4] font-semibold uppercase tracking-wide">
          Frequent Friends
        </span>
        <button className="w-4 h-4 rounded-full bg-[#35373c] hover:bg-[#404249] flex items-center justify-center transition-colors">
          <span className="text-[10px] text-[#949ba4]">?</span>
        </button>
      </div>
      
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none px-2">
        {friends.map((friend) => (
          <button
            key={friend.id}
            onClick={() => onFriendClick?.(friend.id)}
            className="flex flex-col items-center gap-1 min-w-[48px] group"
            title={friend.name}
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-[#5865f2] flex items-center justify-center text-lg ring-2 ring-[#2b2d31] group-hover:ring-[#404249] transition-all">
                {friend.avatar}
              </div>
              <div
                className={`absolute bottom-0 right-0 w-[14px] h-[14px] ${getStatusColor(
                  friend.status
                )} border-[3px] border-[#2b2d31] rounded-full`}
              />
            </div>
            <span className="text-[10px] text-[#949ba4] group-hover:text-[#dbdee1] transition-colors max-w-[48px] truncate text-center leading-tight">
              {friend.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}