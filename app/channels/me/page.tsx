"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Gamepad2, Mic } from "lucide-react";
import { authUtils } from "@/lib/auth";
import ServerSidebar from "@/components/dashboard/ServerSidebar";
import LeftSidebarPanel from "@/components/controls/LeftSidebarPanel";
import AddFriendModal from "@/components/panel/AddFriendModal";
import ActiveNowPanel from "@/components/sidebar/ActiveNowPanel";
import DMConversationView from "@/components/sidebar/DMConversationView";
import FriendsNavigation from "@/components/sidebar/FriendsNavigation";
import OnlineFriendsList from "@/components/sidebar/OnlineFriendsList";
import MyAccountModal from "@/components/settings/MyAccountModal";

const mockServers = [
  { id: 1, name: "My Server", icon: "🎮", color: "bg-blue-500" },
  { id: 2, name: "Friends", icon: "👥", color: "bg-purple-500" },
  { id: 3, name: "Gaming", icon: "🎯", color: "bg-green-500" },
];

const mockFrequentFriends = [
  { id: 1, name: "Awais", status: "online" as const, avatar: "👨" },
  { id: 2, name: "Mak", status: "idle" as const, avatar: "👤" },
  { id: 3, name: "Usman", status: "dnd" as const, avatar: "👨‍💼" },
  { id: 4, name: "Ali", status: "offline" as const, avatar: "🧑" },
];

const mockDirectMessages = [
  {
    id: 1,
    name: "Awais",
    lastMessage: "Hey, are you there?",
    status: "online" as const,
    avatar: "👨",
    hasNew: true,
  },
  {
    id: 2,
    name: "Mak",
    lastMessage: "Thanks for the help!",
    status: "idle" as const,
    avatar: "👤",
    hasNew: false,
  },
  {
    id: 3,
    name: "Usman",
    lastMessage: "See you tomorrow",
    status: "dnd" as const,
    avatar: "👨‍💼",
    hasNew: false,
  },
  {
    id: 4,
    name: "JOJI",
    lastMessage: "Let's play!",
    status: "online" as const,
    avatar: "❤️",
    hasNew: true,
  },
  {
    id: 5,
    name: "Ali",
    lastMessage: "Goodbye!",
    status: "offline" as const,
    avatar: "🧑",
    hasNew: false,
  },
];

const mockOnlineFriends = [
  {
    id: 1,
    name: "Awais",
    status: "online" as const,
    avatar: "👨",
    activity: "Playing Valorant",
    activityIcon: <Gamepad2 className="w-4 h-4" />,
  },
  {
    id: 2,
    name: "JOJI",
    status: "online" as const,
    avatar: "❤️",
    activity: "In Voice Channel",
    activityIcon: <Mic className="w-4 h-4" />,
  },
];

type FriendsTab = "online" | "all" | "pending" | "blocked";

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<FriendsTab>("online");
  const [selectedDM, setSelectedDM] = useState<
    (typeof mockDirectMessages)[0] | null
  >(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);
  
  const [userData, setUserData] = useState<{
    username: string;
    discriminator: string;
    email: string;
    phoneNumber?: string;
    status: "online" | "idle" | "dnd" | "offline";
  } | null>(null);

  useEffect(() => {
    // Check authentication
    if (!authUtils.isAuthenticated()) {
      router.push("/auth/login");
      return;
    }

    // Get user data
    const user = authUtils.getUserData();
    if (user) {
      setUserData({
        username: user.name || "User",
        discriminator: "0001",
        email: user.email || "user@example.com",
        phoneNumber: user.phone || undefined,
        status: "online",
      });
    }
  }, [router]);

  const handleDMClick = (dmId: number) => {
    const dm = mockDirectMessages.find((d) => d.id === dmId);
    setSelectedDM(dm || null);
  };

  const handleAddFriend = async (username: string) => {
    // Implement API call to add friend
    console.log("Adding friend:", username);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  const handleUpdateProfile = async (updates: Partial<typeof userData>) => {
    try {
      // Replace with your actual API endpoint
      const response = await fetch("/api/user/update", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      // Update local state
      setUserData((prev) => (prev ? { ...prev, ...updates } : prev));
    } catch (error) {
      throw error;
    }
  };

  const handleLogout = () => {
    authUtils.logout();
    router.push("/auth/login");
  };

  if (!userData) {
    return (
      <div className="flex h-screen bg-slate-900 items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-900 text-white overflow-hidden">
      {/* Server Sidebar */}
      <ServerSidebar
        servers={mockServers}
        onHomeClick={() => {
          setSelectedDM(null);
          setActiveTab("online");
        }}
        onServerClick={(serverId) => console.log("Server clicked:", serverId)}
        onAddServerClick={() => console.log("Add server")}
        onExploreClick={() => console.log("Explore servers")}
      />

      {/* Left Sidebar Panel */}
      <LeftSidebarPanel
        frequentFriends={mockFrequentFriends}
        directMessages={mockDirectMessages}
        user={userData}
        selectedDMId={selectedDM?.id}
        isMuted={isMuted}
        isDeafened={isDeafened}
        onSearchClick={() => console.log("Search clicked")}
        onQuestsClick={() => console.log("Quests clicked")}
        onFriendClick={(friendId) => console.log("Friend clicked:", friendId)}
        onDMClick={handleDMClick}
        onAddDMClick={() => console.log("Add DM clicked")}
        onMuteToggle={() => setIsMuted(!isMuted)}
        onDeafenToggle={() => setIsDeafened(!isDeafened)}
        onSettingsClick={() => setShowAccountModal(true)}
        onUserClick={() => console.log("User clicked")}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Friends Navigation */}
        <FriendsNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onAddFriendClick={() => setShowAddFriend(true)}
        />

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {selectedDM ? (
            <DMConversationView
              friendName={selectedDM.name}
              friendAvatar={selectedDM.avatar}
            />
          ) : activeTab === "online" ? (
            <OnlineFriendsList
              friends={mockOnlineFriends}
              onMessageClick={(friendId) => console.log("Message:", friendId)}
              onCallClick={(friendId) => console.log("Call:", friendId)}
              onVideoClick={(friendId) => console.log("Video:", friendId)}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-400">
                <p>No content for {activeTab} tab yet</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Active Now Panel */}
      <ActiveNowPanel activeFriends={[]} />

      {/* Add Friend Modal */}
      <AddFriendModal
        isOpen={showAddFriend}
        onClose={() => setShowAddFriend(false)}
        onAddFriend={handleAddFriend}
      />

      {/* My Account Modal */}
      <MyAccountModal
        isOpen={showAccountModal}
        onClose={() => setShowAccountModal(false)}
        user={{
          displayName: userData.username,
          username: userData.username,
          email: userData.email,
          phoneNumber: userData.phoneNumber,
          status: userData.status,
        }}
        onUpdateProfile={handleUpdateProfile}
        onLogout={handleLogout}
      />
    </div>
  );
}