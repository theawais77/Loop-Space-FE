"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, Video, Users } from "lucide-react";

interface OnlineFriend {
  id: number;
  name: string;
  status: "online" | "idle" | "dnd";
  avatar: string;
  activity?: string;
  activityIcon?: React.ReactNode;
}

interface OnlineFriendsListProps {
  friends: OnlineFriend[];
  onMessageClick?: (friendId: number) => void;
  onCallClick?: (friendId: number) => void;
  onVideoClick?: (friendId: number) => void;
}

const getStatusColor = (status: OnlineFriend["status"]) => {
  switch (status) {
    case "online":
      return "bg-green-500";
    case "idle":
      return "bg-yellow-500";
    case "dnd":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
};

export default function OnlineFriendsList({
  friends,
  onMessageClick,
  onCallClick,
  onVideoClick,
}: OnlineFriendsListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFriends = friends.filter((friend) =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (friends.length === 0) {
    return (
      <div className="p-8">
        <div className="text-center py-20">
          <div className="text-gray-500 mb-4">
            <Users className="w-24 h-24 mx-auto opacity-20" />
          </div>
          <p className="text-gray-400">
            There are no friends online at this time. Check back later!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded text-sm focus:outline-none focus:border-blue-500 text-white placeholder-gray-500"
        />
      </div>

      {/* Friends Count */}
      <h3 className="text-xs text-gray-400 font-semibold mb-4">
        ONLINE — {filteredFriends.length}
      </h3>

      {/* Friends List */}
      <div className="space-y-2">
        {filteredFriends.map((friend) => (
          <div
            key={friend.id}
            className="flex items-center justify-between p-3 border-t border-slate-700 hover:bg-slate-800 rounded transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center text-xl">
                  {friend.avatar}
                </div>
                <span
                  className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(
                    friend.status
                  )} border-2 border-slate-900 rounded-full`}
                />
              </div>
              <div>
                <div className="font-medium">{friend.name}</div>
                {friend.activity && (
                  <div className="text-sm text-gray-400 flex items-center space-x-1">
                    {friend.activityIcon}
                    <span>{friend.activity}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => onMessageClick?.(friend.id)}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-full transition-colors"
                title="Message"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              <button
                onClick={() => onCallClick?.(friend.id)}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-full transition-colors"
                title="Call"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                onClick={() => onVideoClick?.(friend.id)}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-full transition-colors"
                title="Video Call"
              >
                <Video className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}