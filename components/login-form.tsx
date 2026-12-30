"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

type UserType = "employer" | "employee";

interface LoginFormProps {
  isSignup: boolean;
  initialRole: UserType;
  onContinue: (role: UserType, email: string) => void;
}

export default function LoginForm({ isSignup, initialRole, onContinue }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const title = isSignup ? "Sign Up" : "Login";
  const switchQuery = new URLSearchParams();
  if (!isSignup) switchQuery.set("signup", "true");
  if (userType === "employer") switchQuery.set("role", "employer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onContinue(userType, email);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">{title}</h1>
      <p className="text-center text-gray-300 mb-8">
        {isSignup ? "Create your SkillKwiz account" : "Sign in to access your account"}
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-6">
          <button
            type="button"
            aria-pressed={userType === "employee"}
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center py-3 px-2 rounded-md text-white ${
              userType === "employee"
                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            <span aria-hidden="true" className="mr-2">👤</span> Employee
          </button>
          <button
            type="button"
            aria-pressed={userType === "employer"}
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center py-3 px-2 rounded-md text-white ${
              userType === "employer"
                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            <span aria-hidden="true" className="mr-2">👤</span> Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-2">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block mb-2">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignup ? "Create a password" : "Enter your password"}
              className="w-full bg-[#333333] rounded pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {!isSignup && (
          <div className="text-right">
            <a href="#" className="text-blue-400 hover:text-blue-300 text-sm">
              Forgot Password?
            </a>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
        >
          {title}
        </button>

        <div className="text-center mt-4">
          <p className="text-gray-300">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link
              href={{ pathname: "/services", query: switchQuery.toString() }}
              className="text-white font-medium underline underline-offset-4 hover:text-blue-200"
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
