"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Mail, Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import { authApi, ApiRequestError } from "@/lib/api";
import { authUtils } from "@/lib/auth";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    general?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!authUtils.isValidEmail(email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await authApi.forgotPassword(email);

      // Navigate to OTP verification page with email
      router.push(`/auth/verify-otp?email=${encodeURIComponent(email)}`);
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

  const handleChange = (value: string) => {
    setEmail(value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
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
          Enter your email address and we'll send you an OTP to reset your password.
        </p>
      </div>

      {/* Email Field */}
      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-gray-300">
          Email Address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-500" />
          </div>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => handleChange(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
              errors.email
                ? "border-red-500 focus:ring-red-500/50"
                : "border-slate-700 focus:ring-purple-500/50"
            }`}
            placeholder="john@example.com"
            disabled={isLoading}
          />
        </div>
        {errors.email && (
          <p className="text-red-400 text-sm flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{errors.email}</span>
          </p>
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
            <span>Sending OTP...</span>
          </>
        ) : (
          <span>Send OTP</span>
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