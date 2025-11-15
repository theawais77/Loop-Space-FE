"use client";

import React from "react";
import { Settings, Mic, MicOff, Headphones, User } from "lucide-react";

interface UserData {
  username: string;
  discriminator: string;
  avatar?: string;
  status: "online" | "idle" | "dnd" | "offline";
}

interface UserPanelProps {
  user: UserData;
  isMuted: boolean;
  isDeafened: boolean;
  onMuteToggle?: () => void;
  onDeafenToggle?: () => void;
  onSettingsClick?: () => void;
  onUserClick?: () => void;
}

const getStatusColor = (status: UserData["status"]) => {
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

export default function UserPanel({
  user,
  isMuted,
  isDeafened,
  onMuteToggle,
  onDeafenToggle,
  onSettingsClick,
  onUserClick,
}: UserPanelProps) {
  return (
    <div className="p-2 bg-slate-950 flex items-center justify-between">
      <button
        onClick={onUserClick}
        className="flex items-center space-x-2 hover:bg-slate-800 rounded p-1 transition-colors"
      >
        <div className="relative">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.username}
              className="w-8 h-8 rounded-full"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
          )}
          <span
            className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(
              user.status
            )} border-2 border-slate-950 rounded-full`}
          />
        </div>
        <div className="text-xs text-left">
          <div className="font-semibold">{user.username}</div>
          <div className="text-gray-400">#{user.discriminator}</div>
        </div>
      </button>

      <div className="flex items-center space-x-1">
        <button
          onClick={onMuteToggle}
          className={`p-1.5 hover:bg-slate-700 rounded transition-colors ${
            isMuted ? "text-red-400" : ""
          }`}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <MicOff className="w-4 h-4" />
          ) : (
            <Mic className="w-4 h-4" />
          )}
        </button>
        <button
          onClick={onDeafenToggle}
          className={`p-1.5 hover:bg-slate-700 rounded transition-colors ${
            isDeafened ? "text-red-400" : ""
          }`}
          title={isDeafened ? "Undeafen" : "Deafen"}
        >
          <Headphones className="w-4 h-4" />
        </button>
        <button
          onClick={onSettingsClick}
          className="p-1.5 hover:bg-slate-700 rounded transition-colors"
          title="User Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}