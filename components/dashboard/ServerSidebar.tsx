"use client";

import React, { useState } from "react";
import { Home, Plus, Search } from "lucide-react";
import { CreateServerInitialDialog } from "../dashboard/CreateServerInitialDialog";
import { ServerTypeDialog } from "../dashboard/ServerTypeDialog";
import { CreateServerDialog } from "../dashboard/CreateServerDialog";

interface Server {
  id: number;
  name: string;
  icon: string;
  color: string;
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
    // Add your join server logic here
  };

  return (
    <>
      <div className="w-18 bg-slate-950 flex flex-col items-center py-3 space-y-2">
        {/* Home Button */}
        <button
          onClick={onHomeClick}
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center hover:rounded-xl transition-all transform hover:scale-110"
          title="Home"
        >
          <Home className="w-6 h-6" />
        </button>

        <div className="w-8 h-0.5 bg-slate-700 rounded-full" />

        {/* Server Icons */}
        {servers.map((server) => (
          <button
            key={server.id}
            onClick={() => onServerClick?.(server.id)}
            className={`w-12 h-12 rounded-2xl ${server.color} flex items-center justify-center hover:rounded-xl transition-all transform hover:scale-110 text-2xl`}
            title={server.name}
          >
            {server.icon}
          </button>
        ))}

        {/* Add Server */}
        <button
          onClick={handleAddServerClick}
          className="w-12 h-12 rounded-2xl bg-slate-800 hover:bg-green-600 flex items-center justify-center hover:rounded-xl transition-all transform hover:scale-110"
          title="Add a Server"
        >
          <Plus className="w-6 h-6" />
        </button>

        {/* Explore Servers */}
        <button
          onClick={onExploreClick}
          className="w-12 h-12 rounded-2xl bg-slate-800 hover:bg-green-600 flex items-center justify-center hover:rounded-xl transition-all transform hover:scale-110"
          title="Explore Public Servers"
        >
          <Search className="w-5 h-5" />
        </button>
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