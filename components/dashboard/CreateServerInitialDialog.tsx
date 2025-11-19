"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, ChevronRight } from "lucide-react";

interface CreateServerInitialDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateMyOwn: () => void;
  onSelectTemplate: (template: string) => void;
  onJoinServer: () => void;
}

export function CreateServerInitialDialog({
  open,
  onOpenChange,
  onCreateMyOwn,
  onSelectTemplate,
  onJoinServer,
}: CreateServerInitialDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#313338] border-none text-white p-0 max-w-[440px] gap-0 overflow-hidden">
        {/* Close button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none z-50"
        >
          <X className="h-5 w-5 text-[#b5bac1]" />
          <span className="sr-only">Close</span>
        </button>

        <div className="p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <DialogTitle className="text-2xl font-bold text-white mb-2">
              Create Your Server
            </DialogTitle>
            <p className="text-[#b5bac1] text-sm">
              Your server is where you and your friends hang out. Make yours and start talking.
            </p>
          </div>

          {/* Create My Own Button */}
          <button
            onClick={onCreateMyOwn}
            className="w-full bg-[#2b2d31] hover:bg-[#35373c] rounded-lg p-4 mb-2 flex items-center justify-between group transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-2xl">
                🏠
              </div>
              <span className="text-white font-semibold">Create My Own</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#b5bac1] group-hover:text-white transition-colors" />
          </button>

          {/* Divider */}
          <div className="my-4">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-px bg-[#3f4147]" />
              <span className="text-xs font-bold uppercase text-[#b5bac1]">
                Start from a template
              </span>
              <div className="flex-1 h-px bg-[#3f4147]" />
            </div>
          </div>

          {/* Template Options */}
          <div className="space-y-2 mb-4">
            <button
              onClick={() => onSelectTemplate("gaming")}
              className="w-full bg-[#2b2d31] hover:bg-[#35373c] rounded-lg p-4 flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#5865f2] flex items-center justify-center text-2xl">
                  🎮
                </div>
                <span className="text-white font-semibold">Gaming</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#b5bac1] group-hover:text-white transition-colors" />
            </button>

            <button
              onClick={() => onSelectTemplate("friends")}
              className="w-full bg-[#2b2d31] hover:bg-[#35373c] rounded-lg p-4 flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#5865f2] flex items-center justify-center text-2xl">
                  💗
                </div>
                <span className="text-white font-semibold">Friends</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#b5bac1] group-hover:text-white transition-colors" />
            </button>

            <button
              onClick={() => onSelectTemplate("study")}
              className="w-full bg-[#2b2d31] hover:bg-[#35373c] rounded-lg p-4 flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#5865f2] flex items-center justify-center text-2xl">
                  🎂
                </div>
                <span className="text-white font-semibold">Study Group</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#b5bac1] group-hover:text-white transition-colors" />
            </button>

            <button
              onClick={() => onSelectTemplate("school")}
              className="w-full bg-[#2b2d31] hover:bg-[#35373c] rounded-lg p-4 flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#5865f2] flex items-center justify-center text-2xl">
                  📋
                </div>
                <span className="text-white font-semibold">School Club</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#b5bac1] group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Already have invite */}
          <div className="text-center mt-6">
            <h3 className="text-xl font-bold text-white mb-4">
              Have an invite already?
            </h3>
            <Button
              onClick={onJoinServer}
              className="w-full bg-[#3f4147] hover:bg-[#4e5058] text-white h-11"
            >
              Join a Server
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}