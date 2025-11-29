"use client";

import React from "react";
import { Mic, MicOff, Headphones, HeadphoneOff, Settings, CircleUser } from "lucide-react";

interface UserPanelProps {
  username: string;
  discriminator?: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar?: string;
  isMuted?: boolean;
  isDeafened?: boolean;
  onMuteToggle?: () => void;
  onDeafenToggle?: () => void;
  onSettingsClick?: () => void;
  onUserClick?: () => void;
}

const getStatusColor = (status: UserPanelProps["status"]) => {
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

export default function UserPanel({
  username,
  discriminator,
  status,
  avatar,
  isMuted = false,
  isDeafened = false,
  onMuteToggle,
  onDeafenToggle,
  onSettingsClick,
  onUserClick,
}: UserPanelProps) {
  return (
    <div className="mt-auto bg-[#232428] px-2.5 py-2.5">
      <div className="flex items-center gap-2">
        {/* User Avatar and Info */}
        <button
          onClick={onUserClick}
          className="flex items-center gap-2 flex-1 min-w-0 hover:bg-[#2e3035] rounded px-1.5 py-1.5 transition-colors group"
        >
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            {avatar ? (
              <img
                src={avatar}
                alt={username}
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#5865f2] flex items-center justify-center">
                <CircleUser className="w-5 h-5 text-white" />
              </div>
            )}
            {/* Status Indicator */}
            <div
              className={`absolute -bottom-0.5 -right-0.5 w-[14px] h-[14px] ${getStatusColor(
                status
              )} border-[3px] border-[#232428] rounded-full`}
            />
          </div>

          {/* Username */}
          <div className="flex-1 min-w-0 text-left">
            <div className="text-sm font-semibold text-[#f2f3f5] truncate">
              {username}
            </div>
            {discriminator && (
              <div className="text-xs text-[#b5bac1] truncate">
                #{discriminator}
              </div>
            )}
          </div>
        </button>

        {/* Control Buttons */}
        <div className="flex items-center gap-0.5 flex-shrink-0">
          {/* Mute Button */}
          <button
            onClick={onMuteToggle}
            className={`w-8 h-8 rounded hover:bg-[#35373c] flex items-center justify-center transition-colors ${
              isMuted ? "text-[#f23f43]" : "text-[#b5bac1] hover:text-[#dbdee1]"
            }`}
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <MicOff className="w-[18px] h-[18px]" />
            ) : (
              <Mic className="w-[18px] h-[18px]" />
            )}
          </button>

          {/* Deafen Button */}
          <button
            onClick={onDeafenToggle}
            className={`w-8 h-8 rounded hover:bg-[#35373c] flex items-center justify-center transition-colors ${
              isDeafened ? "text-[#f23f43]" : "text-[#b5bac1] hover:text-[#dbdee1]"
            }`}
            title={isDeafened ? "Undeafen" : "Deafen"}
          >
            {isDeafened ? (
              <HeadphoneOff className="w-[18px] h-[18px]" />
            ) : (
              <Headphones className="w-[18px] h-[18px]" />
            )}
          </button>

          {/* Settings Button */}
          <button
            onClick={onSettingsClick}
            className="w-8 h-8 rounded hover:bg-[#35373c] flex items-center justify-center text-[#b5bac1] hover:text-[#dbdee1] transition-colors"
            title="User Settings"
          >
            <Settings className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}