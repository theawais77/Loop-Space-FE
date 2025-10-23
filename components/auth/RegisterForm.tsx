"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Phone, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { authApi, ApiRequestError } from "@/lib/api";
import { authUtils } from "@/lib/auth";

export default function RegisterForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    userName: "",
    userEmail: "",
    password: "",
    confirmPassword: "",
    userPhoneNumber: "",
  });
  const [errors, setErrors] = useState<{
    userName?: string;
    userEmail?: string;
    password?: string;
    confirmPassword?: string;
    userPhoneNumber?: string;
    general?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    // Username validation
    if (!formData.userName.trim()) {
      newErrors.userName = "Name is required";
    } else if (formData.userName.trim().length < 2) {
      newErrors.userName = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.userEmail.trim()) {
      newErrors.userEmail = "Email is required";
    } else if (!authUtils.isValidEmail(formData.userEmail)) {
      newErrors.userEmail = "Please enter a valid email";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Phone validation
    if (!formData.userPhoneNumber.trim()) {
      newErrors.userPhoneNumber = "Phone number is required";
    } else if (!authUtils.isValidPhone(formData.userPhoneNumber)) {
      newErrors.userPhoneNumber = "Please enter a valid phone number (e.g., +1234567890)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await authApi.register({
        UserName: formData.userName,
        UserEmail: formData.userEmail,
        password: formData.password,
        UserPhoneNumber: formData.userPhoneNumber,
      });

      // Show success message
      setSuccessMessage(response.message || "Registration successful! Redirecting to login...");

      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push("/auth/login");
      }, 2000);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setErrors({ general: error.message });
      } else {
        setErrors({ general: "An unexpected error occurred. Please try again." });
      }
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
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Success Message */}
      {successMessage && (
        <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
          <p className="text-green-400 text-sm">{successMessage}</p>
        </div>
      )}

      {/* General Error */}
      {errors.general && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-red-400 text-sm">{errors.general}</p>
        </div>
      )}

      {/* Name Field */}
      <div className="space-y-2">
        <label htmlFor="userName" className="block text-sm font-medium text-gray-300">
          Full Name
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-gray-500" />
          </div>
          <input
            id="userName"
            type="text"
            value={formData.userName}
            onChange={(e) => handleChange("userName", e.target.value)}
            className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
              errors.userName
                ? "border-red-500 focus:ring-red-500/50"
                : "border-slate-700 focus:ring-purple-500/50"
            }`}
            placeholder="John Doe"
            disabled={isLoading}
          />
        </div>
        {errors.userName && (
          <p className="text-red-400 text-sm flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{errors.userName}</span>
          </p>
        )}
      </div>

      {/* Email Field */}
      <div className="space-y-2">
        <label htmlFor="userEmail" className="block text-sm font-medium text-gray-300">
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

      {/* Phone Field */}
      <div className="space-y-2">
        <label htmlFor="userPhoneNumber" className="block text-sm font-medium text-gray-300">
          Phone Number
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Phone className="h-5 w-5 text-gray-500" />
          </div>
          <input
            id="userPhoneNumber"
            type="tel"
            value={formData.userPhoneNumber}
            onChange={(e) => handleChange("userPhoneNumber", e.target.value)}
            className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
              errors.userPhoneNumber
                ? "border-red-500 focus:ring-red-500/50"
                : "border-slate-700 focus:ring-purple-500/50"
            }`}
            placeholder="+1234567890"
            disabled={isLoading}
          />
        </div>
        {errors.userPhoneNumber && (
          <p className="text-red-400 text-sm flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{errors.userPhoneNumber}</span>
          </p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-medium text-gray-300">
          Password
        </label>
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

      {/* Confirm Password Field */}
      <div className="space-y-2">
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300">
          Confirm Password
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-gray-500" />
          </div>
          <input
            id="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
              errors.confirmPassword
                ? "border-red-500 focus:ring-red-500/50"
                : "border-slate-700 focus:ring-purple-500/50"
            }`}
            placeholder="••••••••"
            disabled={isLoading}
          />
        </div>
        {errors.confirmPassword && (
          <p className="text-red-400 text-sm flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{errors.confirmPassword}</span>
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
            <span>Creating account...</span>
          </>
        ) : (
          <span>Create Account</span>
        )}
      </button>

      {/* Login Link */}
      <p className="text-center text-gray-400">
        Already have an account?{" "}
        <a
          href="/auth/login"
          className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
        >
          Sign in
        </a>
      </p>
    </form>
  );
}