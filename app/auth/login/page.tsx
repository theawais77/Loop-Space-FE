import React from "react";
import LoginForm from "@/components/auth/LoginForm";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4">
          <LogIn className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Welcome Back
        </h1>
        <p className="text-gray-400">
          Sign in to continue to LoopSpace
        </p>
      </div>

      {/* Login Form */}
      <LoginForm />
    </div>
  );
}