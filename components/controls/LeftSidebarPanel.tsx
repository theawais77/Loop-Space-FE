"use client";

import React from "react";
import DirectMessagesList from "../dashboard/DirectMessagesList";
import FrequentFriends from "../dashboard/FrequentFriends";
import QuestsSection from "../dashboard/QuestsSection";
import SearchBar from "../dashboard/SearchBar";
import UserPanel from "../dashboard/UserPanel";

interface Friend {
  id: number;
  name: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar: string;
}

interface DirectMessage {
  id: number;
  name: string;
  lastMessage: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar: string;
  hasNew: boolean;
}

interface UserData {
  username: string;
  discriminator: string;
  avatar?: string;
  status: "online" | "idle" | "dnd" | "offline";
}

interface LeftSidebarPanelProps {
  frequentFriends: Friend[];
  directMessages: DirectMessage[];
  user: UserData;
  selectedDMId?: number | null;
  isMuted: boolean;
  isDeafened: boolean;
  onSearchClick?: () => void;
  onQuestsClick?: () => void;
  onFriendClick?: (friendId: number) => void;
  onDMClick?: (dmId: number) => void;
  onAddDMClick?: () => void;
  onMuteToggle?: () => void;
  onDeafenToggle?: () => void;
  onSettingsClick?: () => void;
  onUserClick?: () => void;
}

export default function LeftSidebarPanel({
  frequentFriends,
  directMessages,
  user,
  selectedDMId,
  isMuted,
  isDeafened,
  onSearchClick,
  onQuestsClick,
  onFriendClick,
  onDMClick,
  onAddDMClick,
  onMuteToggle,
  onDeafenToggle,
  onSettingsClick,
  onUserClick,
}: LeftSidebarPanelProps) {
  return (
    <div className="w-60 bg-slate-800 flex flex-col">
      {/* Search Bar */}
      <SearchBar onSearch={onSearchClick} />

      {/* Quests Section */}
      <QuestsSection onClick={onQuestsClick} />

      {/* Frequent Friends */}
      <FrequentFriends friends={frequentFriends} onFriendClick={onFriendClick} />

      {/* Direct Messages */}
      <DirectMessagesList
        messages={directMessages}
        selectedDMId={selectedDMId}
        onDMClick={onDMClick}
        onAddDMClick={onAddDMClick}
      />

      {/* User Panel */}
      <UserPanel
        user={user}
        isMuted={isMuted}
        isDeafened={isDeafened}
        onMuteToggle={onMuteToggle}
        onDeafenToggle={onDeafenToggle}
        onSettingsClick={onSettingsClick}
        onUserClick={onUserClick}
      />
    </div>
  );
}