"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, ChevronRight } from "lucide-react";

interface ServerTypeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBack: () => void;
  onSelectType: (type: "community" | "friends") => void;
  onSkip: () => void;
}

export function ServerTypeDialog({
  open,
  onOpenChange,
  onBack,
  onSelectType,
  onSkip,
}: ServerTypeDialogProps) {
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
              Tell Us More About Your Server
            </DialogTitle>
            <p className="text-[#b5bac1] text-sm">
              In order to help you with your setup, is your new server for just a few friends or a larger community?
            </p>
          </div>

          {/* Options */}
          <div className="space-y-2 mb-4">
            <button
              onClick={() => onSelectType("community")}
              className="w-full bg-[#2b2d31] hover:bg-[#35373c] rounded-lg p-4 flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#5865f2] flex items-center justify-center text-2xl">
                  🌐
                </div>
                <span className="text-white font-semibold">For a club or community</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#b5bac1] group-hover:text-white transition-colors" />
            </button>

            <button
              onClick={() => onSelectType("friends")}
              className="w-full bg-[#2b2d31] hover:bg-[#35373c] rounded-lg p-4 flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#5865f2] flex items-center justify-center text-2xl">
                  👥
                </div>
                <span className="text-white font-semibold">For me and my friends</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#b5bac1] group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Skip option */}
          <div className="text-center mb-6">
            <p className="text-[#b5bac1] text-sm">
              Not sure? You can{" "}
              <button
                onClick={onSkip}
                className="text-[#00a8fc] hover:underline font-medium"
              >
                skip this question
              </button>{" "}
              for now.
            </p>
          </div>

          {/* Back button */}
          <div className="flex justify-start bg-[#2b2d31] -mx-6 px-6 py-4 -mb-6">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-white hover:bg-transparent hover:underline"
            >
              Back
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}