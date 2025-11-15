"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Loader2, AlertCircle } from "lucide-react";
import { authApi, ApiRequestError } from "@/lib/api";
import { authUtils } from "@/lib/auth";

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    userEmail: "",
    password: "",
  });
  const [errors, setErrors] = useState<{
    userEmail?: string;
    password?: string;
    general?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.userEmail.trim()) {
      newErrors.userEmail = "Email is required";
    } else if (!authUtils.isValidEmail(formData.userEmail)) {
      newErrors.userEmail = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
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
      const response = await authApi.login(
        formData.userEmail,
        formData.password
      );

      if (response.success && response.data) {
        // Store authentication data
        authUtils.login(response.data.access_token, {
          id: response.data.id,
          name: response.data.name,
          userEmail: response.data.userEmail,
        });

        // Redirect to dashboard
        router.push("/channels/me");
      } else {
        setErrors({ general: "Login failed. Please try again." });
      }
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setErrors({ general: error.message });
      } else {
        setErrors({
          general: "An unexpected error occurred. Please try again.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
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

      {/* Email Field */}
      <div className="space-y-2">
        <label
          htmlFor="userEmail"
          className="block text-sm font-medium text-gray-300"
        >
          Email Address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-500" />
          </div>
          <input
            id="userEmail"
            type="email"
            value={formData.userEmail}
            onChange={(e) => handleChange("userEmail", e.target.value)}
            className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
              errors.userEmail
                ? "border-red-500 focus:ring-red-500/50"
                : "border-slate-700 focus:ring-purple-500/50"
            }`}
            placeholder="john@example.com"
            disabled={isLoading}
          />
        </div>
        {errors.userEmail && (
          <p className="text-red-400 text-sm flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{errors.userEmail}</span>
          </p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-300"
          >
            Password
          </label>
          <a
            href="/auth/forgot-password"
            className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            Forgot password?
          </a>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-gray-500" />
          </div>
          <input
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
              errors.password
                ? "border-red-500 focus:ring-red-500/50"
                : "border-slate-700 focus:ring-purple-500/50"
            }`}
            placeholder="••••••••"
            disabled={isLoading}
          />
        </div>
        {errors.password && (
          <p className="text-red-400 text-sm flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{errors.password}</span>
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
            <span>Signing in...</span>
          </>
        ) : (
          <span>Sign In</span>
        )}
      </button>

      {/* Register Link */}
      <p className="text-center text-gray-400">
        Don't have an account?{" "}
        <a
          href="/auth/register"
          className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
        >
          Create one
        </a>
      </p>
    </form>
  );
}
