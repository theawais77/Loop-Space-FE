"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Upload, Plus } from "lucide-react";

interface CreateServerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBack?: () => void; // Add this prop
}

export function CreateServerDialog({
  open,
  onOpenChange,
  onBack,
}: CreateServerDialogProps) {
  const [serverName, setServerName] = useState("");
  const [serverIcon, setServerIcon] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setServerIcon(reader.result as string);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleBack = () => {
    if (onBack) {
      onBack(); // Go back to previous step
    } else {
      onOpenChange(false); // Close if no back handler
    }
    setServerName("");
    setServerIcon(null);
  };

  const handleCreate = () => {
    // Handle server creation logic here
    console.log("Creating server:", { serverName, serverIcon });
    onOpenChange(false);
    // Reset form
    setServerName("");
    setServerIcon(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#313338] border-none text-white p-0 max-w-[440px] gap-0 overflow-hidden">
        {/* Close button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-50"
        >
          <X className="h-5 w-5 text-[#b5bac1]" />
          <span className="sr-only">Close</span>
        </button>

        <div className="p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <DialogTitle className="text-2xl font-bold text-white mb-2">
              Customize Your Server
            </DialogTitle>
            <p className="text-[#b5bac1] text-sm">
              Give your new server a personality with a name and an icon. You
              can always change it later.
            </p>
          </div>

          {/* Upload Icon Section */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <input
                type="file"
                id="server-icon"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <label
                htmlFor="server-icon"
                className="flex items-center justify-center w-20 h-20 rounded-full border-2 border-dashed border-[#4e5058] cursor-pointer hover:border-[#5865f2] transition-colors bg-[#2b2d31] relative group"
              >
                {serverIcon ? (
                  <>
                    <img
                      src={serverIcon}
                      alt="Server icon"
                      className="w-full h-full rounded-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-6 h-6 text-white" />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#5865f2] flex items-center justify-center mb-1">
                      <Upload className="w-6 h-6 text-white" />
                    </div>
                  </div>
                )}
              </label>
              {!serverIcon && (
                <div className="absolute -bottom-1 -right-1 bg-[#5865f2] rounded-full p-1">
                  <Plus className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          </div>

          {!serverIcon && (
            <p className="text-center text-xs text-[#b5bac1] mb-6 uppercase font-semibold">
              Upload
            </p>
          )}

          {/* Server Name Input */}
          <div className="space-y-2 mb-6">
            <Label
              htmlFor="server-name"
              className="text-xs font-bold uppercase text-[#b5bac1]"
            >
              Server Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="server-name"
              type="text"
              value={serverName}
              onChange={(e) => setServerName(e.target.value)}
              className="bg-[#1e1f22] border-none text-white placeholder:text-[#6d6f78] focus-visible:ring-0 focus-visible:ring-offset-0 h-10"
              placeholder="Enter server name"
            />
          </div>

          {/* Community Guidelines */}
          <p className="text-xs text-[#b5bac1] mb-6">
            By creating a server, you agree to Discord's{" "}
            <a href="#" className="text-[#00a8fc] hover:underline">
              Community Guidelines
            </a>
            .
          </p>

          {/* Action Buttons */}
          <div className="flex justify-between items-center bg-[#2b2d31] -mx-6 px-6 py-4 -mb-6">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="text-white hover:bg-transparent hover:underline"
            >
              Back
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!serverName.trim()}
              className="bg-[#5865f2] hover:bg-[#4752c4] text-white font-medium px-8 disabled:bg-[#5865f2] disabled:opacity-50"
            >
              Create
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
