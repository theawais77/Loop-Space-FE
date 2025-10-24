import React from "react";
import VerifyOtpForm from "@/components/auth/VerifyOtpForm";
import { ShieldCheck } from "lucide-react";

export default function VerifyOtpPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4">
          <ShieldCheck className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Verify OTP
        </h1>
        <p className="text-gray-400">
          Enter the code we sent to your email
        </p>
      </div>

      {/* Verify OTP Form */}
      <VerifyOtpForm />
    </div>
  );
}