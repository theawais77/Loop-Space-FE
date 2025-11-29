"use client";

import React, { useState, FormEvent, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, AlertCircle, ArrowLeft, CheckCircle } from "lucide-react";
import { authApi, ApiRequestError } from "@/lib/api";

export default function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [errors, setErrors] = useState<{
    otp?: string;
    general?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!email) {
      router.push("/auth/forgot-password");
    }
  }, [email, router]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }

    if (!/^\d*$/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (errors.otp) {
      setErrors((prev) => ({ ...prev, otp: undefined }));
    }

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) {
      return;
    }

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length && i < 6; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);

    const nextEmptyIndex = newOtp.findIndex((val) => !val);
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex]?.focus();
    } else {
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const otpString = otp.join("");
    if (otpString.length !== 6) {
      setErrors({ otp: "Please enter the complete 6-digit OTP" });
      return;
    }

    setIsLoading(true);

    try {
      await authApi.verifyOtp(email, otpString);
      
      // Navigate to reset password page
      router.push(`/auth/reset-password?email=${encodeURIComponent(email)}&otp=${otpString}`);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setErrors({ general: error.message });
      } else {
        setErrors({ general: "An unexpected error occurred. Please try again." });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    setErrors({});

    try {
      await authApi.forgotPassword(email);
      setResendTimer(60);
      setErrors({ general: undefined });
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setErrors({ general: error.message });
      } else {
        setErrors({ general: "Failed to resend OTP. Please try again." });
      }
    } finally {
      setIsResending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* General Error */}
      {errors.general && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-red-400 text-sm">{errors.general}</p>
        </div>
      )}

      {/* Info Message */}
      <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
        <p className="text-blue-400 text-sm">
          We've sent a 6-digit OTP to <span className="font-semibold">{email}</span>
        </p>
      </div>

      {/* OTP Input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          Enter OTP
        </label>
        <div className="flex justify-between gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className={`w-full h-14 text-center text-2xl font-semibold bg-slate-800/50 border rounded-lg text-white focus:outline-none focus:ring-2 transition-all ${
                errors.otp
                  ? "border-red-500 focus:ring-red-500/50"
                  : "border-slate-700 focus:ring-purple-500/50"
              }`}
              disabled={isLoading}
            />
          ))}
        </div>
        {errors.otp && (
          <p className="text-red-400 text-sm flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{errors.otp}</span>
          </p>
        )}
      </div>

      {/* Resend OTP */}
      <div className="text-center">
        {resendTimer > 0 ? (
          <p className="text-gray-400 text-sm">
            Resend OTP in <span className="text-purple-400 font-semibold">{resendTimer}s</span>
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending}
            className="text-purple-400 hover:text-purple-300 font-semibold text-sm transition-colors disabled:opacity-50"
          >
            {isResending ? "Sending..." : "Resend OTP"}
          </button>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-semibold transition-all transform hover:scale-[1.02] disabled:scale-100 flex items-center justify-center space-x-2"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Verifying...</span>
          </>
        ) : (
          <>
            <CheckCircle className="w-5 h-5" />
            <span>Verify OTP</span>
          </>
        )}
      </button>

      {/* Back to Login Link */}
      <button
        type="button"
        onClick={() => router.push("/auth/login")}
        className="w-full flex items-center justify-center space-x-2 text-gray-400 hover:text-purple-400 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Login</span>
      </button>
    </form>
  );
}