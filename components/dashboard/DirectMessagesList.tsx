"use client";

import React from "react";
import { Plus } from "lucide-react";

interface DirectMessage {
  id: number;
  name: string;
  lastMessage?: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar: string;
  hasNew?: boolean;
  timestamp?: string;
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

export default function DirectMessagesList({
  messages,
  selectedDMId,
  onDMClick,
  onAddDMClick,
}: DirectMessagesListProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-2 py-2">
        {/* Header */}
        <div className="flex items-center justify-between px-2 mb-1">
          <span className="text-[11px] text-[#949ba4] font-semibold uppercase tracking-wide">
            Direct Messages
          </span>
          <button
            onClick={onAddDMClick}
            className="text-[#949ba4] hover:text-[#dbdee1] transition-colors"
            title="Create DM"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* DM List */}
        <div className="space-y-0.5">
          {messages.map((dm) => (
            <button
              key={dm.id}
              onClick={() => onDMClick?.(dm.id)}
              className={`w-full flex items-center gap-3 px-2 py-1.5 rounded group transition-colors ${
                selectedDMId === dm.id
                  ? "bg-[#404249] text-white"
                  : "hover:bg-[#35373c] text-[#949ba4] hover:text-[#dbdee1]"
              }`}
            >
              {/* Avatar with Status */}
              <div className="relative flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#5865f2] flex items-center justify-center text-base">
                  {dm.avatar}
                </div>
                <div
                  className={`absolute -bottom-0.5 -right-0.5 w-[14px] h-[14px] ${getStatusColor(
                    dm.status
                  )} border-[3px] border-[#2b2d31] rounded-full`}
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[15px] font-medium truncate ${
                      selectedDMId === dm.id ? "text-white" : "text-[#f2f3f5]"
                    }`}
                  >
                    {dm.name}
                  </span>
                  {dm.hasNew && (
                    <div className="w-2 h-2 bg-white rounded-full flex-shrink-0" />
                  )}
                </div>
                {dm.lastMessage && (
                  <div className="flex items-center gap-1">
                    <p className="text-[13px] text-[#949ba4] truncate">
                      {dm.lastMessage}
                    </p>
                  </div>
                )}
              </div>

              {/* Timestamp (optional) */}
              {dm.timestamp && (
                <span className="text-[11px] text-[#949ba4] flex-shrink-0">
                  {dm.timestamp}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}