"use client";

import React from "react";
import { Plus } from "lucide-react";

interface DirectMessage {
  id: number;
  name: string;
  lastMessage: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar: string;
  hasNew: boolean;
}

interface DirectMessagesListProps {
  messages: DirectMessage[];
  selectedDMId?: number | null;
  onDMClick?: (dmId: number) => void;
  onAddDMClick?: () => void;
}

const getStatusColor = (status: DirectMessage["status"]) => {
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

export default function DirectMessagesList({
  messages,
  selectedDMId,
  onDMClick,
  onAddDMClick,
}: DirectMessagesListProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-2 py-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400 font-semibold">
            DIRECT MESSAGES
          </span>
          <button
            onClick={onAddDMClick}
            className="hover:text-white transition-colors"
            title="Create DM"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {messages.map((dm) => (
          <button
            key={dm.id}
            onClick={() => onDMClick?.(dm.id)}
            className={`w-full flex items-center space-x-3 px-2 py-2 rounded hover:bg-slate-700 transition-colors ${
              selectedDMId === dm.id ? "bg-slate-700" : ""
            }`}
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-lg">
                {dm.avatar}
              </div>
              <span
                className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(
                  dm.status
                )} border-2 border-slate-800 rounded-full`}
              />
            </div>
            <div className="flex-1 text-left overflow-hidden">
              <div className="text-sm font-medium flex items-center">
                {dm.name}
                {dm.hasNew && (
                  <span className="ml-2 w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <div className="text-xs text-gray-400 truncate">
                {dm.lastMessage}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}