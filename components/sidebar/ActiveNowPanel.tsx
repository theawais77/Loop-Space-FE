"use client";

import React from "react";
import { Clock, Gamepad2, Mic } from "lucide-react";

interface ActiveFriend {
  id: number;
  name: string;
  avatar: string;
  activity: string;
  activityType: "game" | "voice" | "stream";
  startedAt: Date;
}

interface ActiveNowPanelProps {
  activeFriends?: ActiveFriend[];
}

const getActivityIcon = (type: ActiveFriend["activityType"]) => {
  switch (type) {
    case "game":
      return <Gamepad2 className="w-5 h-5 text-green-500" />;
    case "voice":
      return <Mic className="w-5 h-5 text-blue-500" />;
    case "stream":
      return <div className="w-5 h-5 text-purple-500">📹</div>;
    default:
      return null;
  }
};

const getTimeSince = (date: Date) => {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return "just now";
};

export default function ActiveNowPanel({ activeFriends = [] }: ActiveNowPanelProps) {
  return (
    <div className="w-80 bg-slate-800 border-l border-slate-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <h3 className="font-semibold text-lg">Active Now</h3>
      </div>

      {/* Content */}
      {activeFriends.length === 0 ? (
        // Empty State
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="mb-4">
              <div className="w-16 h-16 rounded-full bg-slate-700 mx-auto mb-3 flex items-center justify-center">
                <Clock className="w-8 h-8 text-gray-500" />
              </div>
            </div>
            <h4 className="font-semibold mb-2">It's quiet for now...</h4>
            <p className="text-sm text-gray-400">
              When a friend starts an activity—like playing a game or hanging
              out on voice—we'll show it here!
            </p>
          </div>
        </div>
      ) : (
        // Active Friends List
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {activeFriends.map((friend) => (
            <div
              key={friend.id}
              className="p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center text-xl flex-shrink-0">
                  {friend.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm mb-1">{friend.name}</div>
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    {getActivityIcon(friend.activityType)}
                    <span className="truncate">{friend.activity}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {getTimeSince(friend.startedAt)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}