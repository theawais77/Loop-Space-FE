"use client";

import React, { useState, useRef } from "react";
import { X, Camera, Loader2, AlertCircle, CheckCircle } from "lucide-react";

interface UserProfile {
  displayName: string;
  username: string;
  email: string;
  phoneNumber?: string;
  avatar?: string;
  banner?: string;
  status: "online" | "idle" | "dnd" | "offline";
}

interface MyAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpdateProfile?: (updates: Partial<UserProfile>) => Promise<void>;
  onLogout?: () => void;
}

export default function MyAccountModal({
  isOpen,
  onClose,
  user,
  onUpdateProfile,
  onLogout,
}: MyAccountModalProps) {
  const [isEditingDisplay, setIsEditingDisplay] = useState(false);
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [isEditingPhone, setIsEditingPhone] = useState(false);

  const [displayName, setDisplayName] = useState(user.displayName);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber || "");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showEmailReveal, setShowEmailReveal] = useState(false);
  const [showPhoneReveal, setShowPhoneReveal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const maskEmail = (email: string) => {
    const [username, domain] = email.split("@");
    return `${"*".repeat(username.length)}@${domain}`;
  };

  const maskPhone = (phone: string) => {
    return `${"*".repeat(phone.length - 4)}${phone.slice(-4)}`;
  };

  const handleSave = async (field: keyof UserProfile, value: string) => {
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      await onUpdateProfile?.({ [field]: value });
      setSuccess(`${field} updated successfully!`);
      setTimeout(() => setSuccess(""), 3000);

      // Close editing mode
      if (field === "displayName") setIsEditingDisplay(false);
      if (field === "username") setIsEditingUsername(false);
      if (field === "email") setIsEditingEmail(false);
      if (field === "phoneNumber") setIsEditingPhone(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : `Failed to update ${field}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemovePhone = async () => {
    setError("");
    setIsLoading(true);

    try {
      await onUpdateProfile?.({ phoneNumber: undefined });
      setPhoneNumber("");
      setSuccess("Phone number removed successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to remove phone number"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarClick = () => {
    avatarInputRef.current?.click();
  };

  const handleBannerClick = () => {
    bannerInputRef.current?.click();
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Convert to base64 or handle upload
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setIsLoading(true);
      setError("");
      
      try {
        await onUpdateProfile?.({ avatar: base64String });
        setSuccess("Avatar updated successfully!");
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to update avatar");
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleBannerChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setIsLoading(true);
      setError("");
      
      try {
        await onUpdateProfile?.({ banner: base64String });
        setSuccess("Banner updated successfully!");
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to update banner");
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    onLogout?.();
    setShowLogoutConfirm(false);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-slate-900 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">My Account</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Banner & Avatar Section */}
          <div className="relative">
            {/* Banner */}
            <div className="h-32 sm:h-40 bg-gradient-to-br from-orange-400 to-orange-500 relative group overflow-hidden">
              {user.banner && (
                <img
                  src={user.banner}
                  alt="Banner"
                  className="w-full h-full object-cover"
                />
              )}
              <input
                ref={bannerInputRef}
                type="file"
                accept="image/*"
                onChange={handleBannerChange}
                className="hidden"
              />
              <button
                onClick={handleBannerClick}
                className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 p-2 bg-slate-900/80 hover:bg-slate-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Avatar */}
            <div className="absolute -bottom-12 sm:-bottom-16 left-4 sm:left-8">
              <div className="relative group">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 border-4 sm:border-8 border-slate-900 flex items-center justify-center text-4xl sm:text-5xl overflow-hidden">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.displayName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>👨</span>
                  )}
                </div>
                <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-500 border-2 sm:border-4 border-slate-900 rounded-full" />
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
                <button
                  onClick={handleAvatarClick}
                  className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <Camera className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* User Info Section */}
          <div className="px-4 sm:px-8 pt-16 sm:pt-20 pb-6 sm:pb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-3">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {user.displayName}
              </h3>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors text-sm font-medium text-white">
                Edit User Profile
              </button>
            </div>

            {/* Status Badge */}
            <div className="inline-flex items-center space-x-2 mb-6 sm:mb-8">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-sm text-gray-400">Online</span>
            </div>

            {/* Alert Messages */}
            {success && (
              <div className="mb-4 sm:mb-6 p-3 rounded-lg bg-green-500/10 border border-green-500/20 flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <p className="text-green-400 text-sm">{success}</p>
              </div>
            )}

            {error && (
              <div className="mb-4 sm:mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* Profile Fields */}
            <div className="space-y-4 sm:space-y-6">
              {/* Display Name */}
              <div className="bg-slate-800 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <div className="flex-1">
                    <label className="text-xs text-gray-400 font-semibold mb-1 block">
                      Display Name
                    </label>
                    {isEditingDisplay ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500"
                          disabled={isLoading}
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() =>
                              handleSave("displayName", displayName)
                            }
                            disabled={isLoading}
                            className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm font-medium transition-colors disabled:opacity-50 text-white"
                          >
                            {isLoading ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              "Save"
                            )}
                          </button>
                          <button
                            onClick={() => {
                              setIsEditingDisplay(false);
                              setDisplayName(user.displayName);
                            }}
                            disabled={isLoading}
                            className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition-colors text-white"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-white">{user.displayName}</p>
                    )}
                  </div>
                  {!isEditingDisplay && (
                    <button
                      onClick={() => setIsEditingDisplay(true)}
                      className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition-colors text-white self-start sm:self-auto"
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>

              {/* Username */}
              <div className="bg-slate-800 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <div className="flex-1">
                    <label className="text-xs text-gray-400 font-semibold mb-1 block">
                      Username
                    </label>
                    {isEditingUsername ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500"
                          disabled={isLoading}
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleSave("username", username)}
                            disabled={isLoading}
                            className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm font-medium transition-colors disabled:opacity-50 text-white"
                          >
                            {isLoading ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              "Save"
                            )}
                          </button>
                          <button
                            onClick={() => {
                              setIsEditingUsername(false);
                              setUsername(user.username);
                            }}
                            disabled={isLoading}
                            className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition-colors text-white"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-white">{user.username}</p>
                    )}
                  </div>
                  {!isEditingUsername && (
                    <button
                      onClick={() => setIsEditingUsername(true)}
                      className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition-colors text-white self-start sm:self-auto"
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="bg-slate-800 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <div className="flex-1">
                    <label className="text-xs text-gray-400 font-semibold mb-1 block">
                      Email
                    </label>
                    {isEditingEmail ? (
                      <div className="space-y-2">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500"
                          disabled={isLoading}
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleSave("email", email)}
                            disabled={isLoading}
                            className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm font-medium transition-colors disabled:opacity-50 text-white"
                          >
                            {isLoading ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              "Save"
                            )}
                          </button>
                          <button
                            onClick={() => {
                              setIsEditingEmail(false);
                              setEmail(user.email);
                            }}
                            disabled={isLoading}
                            className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition-colors text-white"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <p className="text-white break-all">
                          {showEmailReveal ? user.email : maskEmail(user.email)}
                        </p>
                        <button
                          onClick={() => setShowEmailReveal(!showEmailReveal)}
                          className="text-blue-400 hover:text-blue-300 text-sm font-medium whitespace-nowrap"
                        >
                          {showEmailReveal ? "Hide" : "Reveal"}
                        </button>
                      </div>
                    )}
                  </div>
                  {!isEditingEmail && (
                    <button
                      onClick={() => setIsEditingEmail(true)}
                      className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition-colors text-white self-start sm:self-auto"
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>

              {/* Phone Number */}
              <div className="bg-slate-800 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <div className="flex-1">
                    <label className="text-xs text-gray-400 font-semibold mb-1 block">
                      Phone Number
                    </label>
                    {isEditingPhone ? (
                      <div className="space-y-2">
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="+1234567890"
                          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500"
                          disabled={isLoading}
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() =>
                              handleSave("phoneNumber", phoneNumber)
                            }
                            disabled={isLoading}
                            className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm font-medium transition-colors disabled:opacity-50 text-white"
                          >
                            {isLoading ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              "Save"
                            )}
                          </button>
                          <button
                            onClick={() => {
                              setIsEditingPhone(false);
                              setPhoneNumber(user.phoneNumber || "");
                            }}
                            disabled={isLoading}
                            className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition-colors text-white"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : user.phoneNumber ? (
                      <div className="flex items-center space-x-2">
                        <p className="text-white">
                          {showPhoneReveal
                            ? user.phoneNumber
                            : maskPhone(user.phoneNumber)}
                        </p>
                        <button
                          onClick={() => setShowPhoneReveal(!showPhoneReveal)}
                          className="text-blue-400 hover:text-blue-300 text-sm font-medium whitespace-nowrap"
                        >
                          {showPhoneReveal ? "Hide" : "Reveal"}
                        </button>
                      </div>
                    ) : (
                      <p className="text-gray-400">No phone number added</p>
                    )}
                  </div>
                  <div className="flex space-x-2 self-start sm:self-auto">
                    {user.phoneNumber && !isEditingPhone && (
                      <button
                        onClick={handleRemovePhone}
                        disabled={isLoading}
                        className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm font-medium transition-colors disabled:opacity-50 text-white"
                      >
                        Remove
                      </button>
                    )}
                    {!isEditingPhone && (
                      <button
                        onClick={() => setIsEditingPhone(true)}
                        className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition-colors text-white"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-700">
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-colors text-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowLogoutConfirm(false);
            }
          }}
        >
          <div className="bg-slate-800 rounded-lg p-6 max-w-md w-full shadow-2xl border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-3">Confirm Logout</h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to logout? You'll need to sign in again to access your account.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-2.5 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-colors text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors text-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}