"use client";

import React, { useState } from "react";
import { CreateServerInitialDialog } from "../dashboard/CreateServerInitialDialog";
import { ServerTypeDialog } from "../dashboard/ServerTypeDialog";
import { CreateServerDialog } from "../dashboard/CreateServerDialog";
import { Separator } from "@/components/ui/separator";

interface Server {
  id: number;
  name: string;
  icon?: string;
  image?: string;
  color?: string;
  notifications?: number;
}

interface ServerSidebarProps {
  servers?: Server[];
  onHomeClick?: () => void;
  onServerClick?: (serverId: number) => void;
  onAddServerClick?: () => void;
  onExploreClick?: () => void;
}

type DialogStep = "initial" | "type" | "customize" | null;

export default function ServerSidebar({
  servers = [],
  onHomeClick,
  onServerClick,
  onAddServerClick,
  onExploreClick,
}: ServerSidebarProps) {
  const [currentStep, setCurrentStep] = useState<DialogStep>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [activeServerId, setActiveServerId] = useState<number | null>(null);

  const handleAddServerClick = () => {
    setCurrentStep("initial");
    onAddServerClick?.();
  };

  const handleCreateMyOwn = () => {
    setSelectedTemplate(null);
    setCurrentStep("type");
  };

  const handleSelectTemplate = (template: string) => {
    setSelectedTemplate(template);
    setCurrentStep("type");
  };

  const handleSelectType = (type: "community" | "friends") => {
    console.log("Server type:", type);
    setCurrentStep("customize");
  };

  const handleSkipType = () => {
    setCurrentStep("customize");
  };

  const handleBackToInitial = () => {
    setCurrentStep("initial");
    setSelectedTemplate(null);
  };

  const handleBackToType = () => {
    setCurrentStep("type");
  };

  const handleCloseAll = () => {
    setCurrentStep(null);
    setSelectedTemplate(null);
  };

  const handleJoinServer = () => {
    console.log("Join server clicked");
    handleCloseAll();
  };

  const handleServerClick = (serverId: number) => {
    setActiveServerId(serverId);
    onServerClick?.(serverId);
  };

  return (
    <>
      <div className="w-[72px] bg-[#1e1f22] flex flex-col items-center py-3 gap-2 h-screen overflow-y-auto scrollbar-thin scrollbar-thumb-[#1a1b1e] scrollbar-track-transparent">
        {/* Home Button */}
        <div className="relative group">
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-10 bg-white rounded-r-full transition-all duration-200 scale-0 group-hover:scale-100" />
          <button
            onClick={onHomeClick}
            className="relative w-12 h-12 rounded-[24px] bg-[#313338] hover:rounded-[16px] hover:bg-[#5865f2] transition-all duration-200 flex items-center justify-center group"
            title="Direct Messages"
          >
            <svg width="28" height="20" viewBox="0 0 28 20" className="fill-[#dbdee1] group-hover:fill-white transition-colors">
              <path d="M23.0212 1.67671C21.3107 0.879656 19.5079 0.318797 17.6584 0C17.4062 0.461742 17.1749 0.934541 16.9708 1.4184C15.003 1.12145 12.9974 1.12145 11.0283 1.4184C10.8242 0.934541 10.593 0.461744 10.3408 0C8.49072 0.318797 6.68832 0.879656 4.97783 1.67671C0.71369 7.28837 -0.396131 12.7549 0.130124 18.1435C2.18523 19.6526 4.38749 20.8057 6.67489 21.5623C7.19338 20.8928 7.65486 20.1888 8.05597 19.4555C7.3604 19.2002 6.68495 18.8859 6.04248 18.5177C6.21186 18.3914 6.37944 18.2602 6.54522 18.1291C10.6922 20.0847 15.3062 20.0847 19.4532 18.1291C19.6192 18.2602 19.7867 18.3914 19.9561 18.5177C19.3136 18.8859 18.6382 19.2002 17.9426 19.4555C18.3437 20.1888 18.8052 20.8928 19.3237 21.5623C21.6111 20.8057 23.8134 19.6526 25.8685 18.1435C26.4741 11.9285 24.878 6.51955 23.0212 1.67671ZM8.68339 15.1121C7.39251 15.1121 6.33453 13.9286 6.33453 12.4758C6.33453 11.023 7.37169 9.83954 8.68339 9.83954C9.99508 9.83954 11.0524 11.023 11.0332 12.4758C11.0332 13.9286 9.99508 15.1121 8.68339 15.1121ZM17.3152 15.1121C16.0243 15.1121 14.9663 13.9286 14.9663 12.4758C14.9663 11.023 16.0035 9.83954 17.3152 9.83954C18.6269 9.83954 19.6842 11.023 19.665 12.4758C19.665 13.9286 18.6269 15.1121 17.3152 15.1121Z" />
            </svg>
          </button>
        </div>

        {/* Separator */}
        <div className="w-8 h-[2px] bg-[#35363c] rounded-full" />

        {/* Server Icons */}
        {servers.map((server) => (
          <div key={server.id} className="relative group">
            {/* Active Indicator */}
            {activeServerId === server.id && (
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-10 bg-white rounded-r-full transition-all duration-200" />
            )}
            {/* Hover Indicator */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-5 bg-white rounded-r-full transition-all duration-200 scale-0 group-hover:scale-100" />
            
            <button
              onClick={() => handleServerClick(server.id)}
              className={`relative w-12 h-12 rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center overflow-hidden ${
                activeServerId === server.id ? "rounded-[16px]" : ""
              }`}
              title={server.name}
            >
              {server.image ? (
                <img
                  src={server.image}
                  alt={server.name}
                  className="w-full h-full object-cover"
                />
              ) : server.icon ? (
                <div className={`w-full h-full flex items-center justify-center text-xl ${server.color || "bg-[#313338]"}`}>
                  {server.icon}
                </div>
              ) : (
                <div className="w-full h-full bg-[#313338] flex items-center justify-center text-[#dbdee1] font-semibold text-lg">
                  {server.name.substring(0, 2).toUpperCase()}
                </div>
              )}
              
              {/* Notification Badge */}
              {server.notifications && server.notifications > 0 && (
                <div className="absolute -bottom-1 -right-1 min-w-[18px] h-[18px] bg-[#f23f42] rounded-full flex items-center justify-center text-white text-xs font-bold px-1 border-2 border-[#1e1f22]">
                  {server.notifications > 99 ? "99+" : server.notifications}
                </div>
              )}
            </button>
          </div>
        ))}

        {/* Add Server */}
        <div className="relative group">
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-5 bg-[#23a559] rounded-r-full transition-all duration-200 scale-0 group-hover:scale-100" />
          <button
            onClick={handleAddServerClick}
            className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#313338] hover:bg-[#23a559] transition-all duration-200 flex items-center justify-center group"
            title="Add a Server"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" className="fill-[#23a559] group-hover:fill-white transition-colors">
              <path d="M20 11.1111H12.8889V4H11.1111V11.1111H4V12.8889H11.1111V20H12.8889V12.8889H20V11.1111Z" />
            </svg>
          </button>
        </div>

        {/* Explore Servers */}
        <div className="relative group">
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-5 bg-[#23a559] rounded-r-full transition-all duration-200 scale-0 group-hover:scale-100" />
          <button
            onClick={onExploreClick}
            className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#313338] hover:bg-[#23a559] transition-all duration-200 flex items-center justify-center group"
            title="Explore Public Servers"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" className="fill-[#23a559] group-hover:fill-white transition-colors">
              <path d="M21.707 20.293L16.314 14.9C17.403 13.504 18 11.799 18 10C18 7.863 17.167 5.854 15.657 4.343C14.146 2.832 12.137 2 10 2C7.863 2 5.854 2.832 4.343 4.343C2.832 5.854 2 7.863 2 10C2 12.137 2.832 14.146 4.343 15.657C5.854 17.168 7.863 18 10 18C11.799 18 13.504 17.404 14.9 16.314L20.293 21.707L21.707 20.293ZM10 16C8.397 16 6.891 15.376 5.757 14.243C4.624 13.11 4 11.603 4 10C4 8.397 4.624 6.891 5.757 5.757C6.891 4.624 8.397 4 10 4C11.603 4 13.109 4.624 14.243 5.757C15.376 6.891 16 8.397 16 10C16 11.603 15.376 13.11 14.243 14.243C13.109 15.376 11.603 16 10 16Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Step 1: Initial Dialog */}
      <CreateServerInitialDialog
        open={currentStep === "initial"}
        onOpenChange={(open) => !open && handleCloseAll()}
        onCreateMyOwn={handleCreateMyOwn}
        onSelectTemplate={handleSelectTemplate}
        onJoinServer={handleJoinServer}
      />

      {/* Step 2: Server Type Dialog */}
      <ServerTypeDialog
        open={currentStep === "type"}
        onOpenChange={(open) => !open && handleCloseAll()}
        onBack={handleBackToInitial}
        onSelectType={handleSelectType}
        onSkip={handleSkipType}
      />

      {/* Step 3: Customize Server Dialog */}
      <CreateServerDialog
        open={currentStep === "customize"}
        onOpenChange={(open) => !open && handleCloseAll()}
        onBack={handleBackToType}
      />
    </>
  );
}