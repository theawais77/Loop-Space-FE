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
  lastMessage?: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar: string;
  hasNew?: boolean;
}

interface User {
  username: string;
  discriminator?: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar?: string;
}

interface LeftSidebarPanelProps {
  frequentFriends?: Friend[];
  directMessages: DirectMessage[];
  user: User;
  selectedDMId?: number | null;
  isMuted?: boolean;
  isDeafened?: boolean;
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
  frequentFriends = [],
  directMessages,
  user,
  selectedDMId,
  isMuted = false,
  isDeafened = false,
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
    <div className="w-[240px] bg-[#2b2d31] flex flex-col h-screen">
      {/* Search Bar */}
      <SearchBar onSearch={onSearchClick} />

      {/* Quests Section */}
      <QuestsSection onClick={onQuestsClick} hasNew={true} />

      {/* Frequent Friends */}
      {frequentFriends.length > 0 && (
        <FrequentFriends
          friends={frequentFriends}
          onFriendClick={onFriendClick}
        />
      )}

      {/* Direct Messages List */}
      <DirectMessagesList
        messages={directMessages}
        selectedDMId={selectedDMId}
        onDMClick={onDMClick}
        onAddDMClick={onAddDMClick}
      />

      {/* User Panel at Bottom */}
      <UserPanel
        username={user.username}
        discriminator={user.discriminator}
        status={user.status}
        avatar={user.avatar}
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