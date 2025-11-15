"use client";

import React from "react";

interface Friend {
  id: number;
  name: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar: string;
}

interface FrequentFriendsProps {
  friends: Friend[];
  onFriendClick?: (friendId: number) => void;
}

const getStatusColor = (status: Friend["status"]) => {
  switch (status) {
    case "online":
      return "bg-green-500";
    case "idle":
      return "bg-yellow-500";
    case "dnd":
      return "bg-red-500";
    case "offline":
      return "bg-gray-500";
    default:
      return "bg-gray-500";
  }
};

export default function FrequentFriends({
  friends,
  onFriendClick,
}: FrequentFriendsProps) {
  return (
    <div className="px-2 py-2">
      <div className="text-xs text-gray-400 font-semibold mb-2 flex items-center">
        Frequent Friends
        <span className="ml-1 w-4 h-4 bg-slate-700 rounded-full flex items-center justify-center text-[10px]">
          ?
        </span>
      </div>
      <div className="flex space-x-1">
        {friends.slice(0, 4).map((friend) => (
          <button
            key={friend.id}
            onClick={() => onFriendClick?.(friend.id)}
            className="relative w-10 h-10 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-xl transition-colors"
            title={friend.name}
          >
            {friend.avatar}
            <span
              className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(
                friend.status
              )} border-2 border-slate-800 rounded-full`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
