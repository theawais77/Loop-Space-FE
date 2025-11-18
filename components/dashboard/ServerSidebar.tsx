"use client";

import React, { useState } from "react";
import { Home, Plus, Search } from "lucide-react";
import { CreateServerDialog } from "./CreateServerDialog";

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

export default function ServerSidebar({
  servers = [],
  onHomeClick,
  onServerClick,
  onAddServerClick,
  onExploreClick,
}: ServerSidebarProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleAddServerClick = () => {
    setIsCreateDialogOpen(true);
    onAddServerClick?.();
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

        {/* Add Server - This button now opens the dialog */}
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

      {/* Create Server Dialog */}
      <CreateServerDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </>
  );
}