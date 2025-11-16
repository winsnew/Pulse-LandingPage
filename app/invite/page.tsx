"use client";
import AnimatedButton from "@/components/customs/AnimatedButton";
import { Loader2, Lock, Mail, EyeOff, Eye } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import { authService } from "@/hooks/services/auth";
import {
  getPasswordErrors,
  isValidPassword,
  validatePassword,
} from "@/lib/auth/utils";

// Helper function to decode jwt
const decodeJWTEmail = (token: string): string | null => {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const payload = parts[1];
    const decodedPayload = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const payloadObj = JSON.parse(decodedPayload);

    return payloadObj.email || null;
  } catch (error) {
    console.error("Error decoding JWT:", error);
    return null;
  }
};

export default function InviteLanding() {
  const searchParams = useSearchParams();
  const inviteToken = searchParams?.get("token");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifyingToken, setIsVerifyingToken] = useState(true);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    const unpackEmailFromToken = async () => {
      if (!inviteToken) {
        setError("Invalid or missing invitation token");
        setIsVerifyingToken(false);
        return;
      }

      try {
        setIsVerifyingToken(true);

        // manual JWT decode
        const manualEmail = decodeJWTEmail(inviteToken);
        if (manualEmail) {
          console.log("Using manual JWT decode, email:", manualEmail);
          setEmail(manualEmail);
          setError("");
          return;
        }

        // manual decode
        console.log("Manual decode failed, trying API unpack-email...");
        const result = await authService.unpackEmail(inviteToken);
        setEmail(result.email);
        setError("");
      } catch (err) {
        console.error("Token verification error:", err);

        // fallback: manual decode
        const manualEmail = decodeJWTEmail(inviteToken);
        if (manualEmail) {
          console.log(
            "Using manual decode after API failure, email:",
            manualEmail
          );
          setEmail(manualEmail);
          setError("");
        } else {
          setError(
            err instanceof Error
              ? err.message
              : "Invalid invitation link. Please request a new one."
          );
        }
      } finally {
        setIsVerifyingToken(false);
      }
    };

    unpackEmailFromToken();
  }, [inviteToken]);

  useEffect(() => {
    if (!inviteToken) {
      router.push("https://www.pulsenow.io");
    }
  }, [inviteToken, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setError("");
    setIsLoading(true);

    if (!inviteToken || !email || !password) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    // Validasi password
    const passwordValidCtx = validatePassword(password);
    if (!isValidPassword(passwordValidCtx)) {
      const errors = getPasswordErrors(passwordValidCtx);
      setErrors(errors);
      setIsLoading(false);
      return;
    }

    try {
      console.log("Creating account with email:", email);
      
      // Register user
      const userData = {
        email: email,
        password: password,
      };

      await authService.register(userData);
      
      console.log("Account created successfully, redirecting to verify-email");
      router.push(`/verify-email?email=${encodeURIComponent(email)}`);
      
    } catch (err) {
      console.error("Error creating account:", err);
      
      // Handle err spec
      if (err instanceof Error) {
        if (err.message.includes("already exists") || err.message.includes("already registered")) {
          setError("This email is already registered. Please try logging in instead.");
        } else if (err.message.includes("password")) {
          setError("Password does not meet requirements. Please try a different password.");
        } else {
          setError(err.message || "Failed to create account. Please try again.");
        }
      } else {
        setError("Failed to create account. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (error) setError("");
    if (errors.length > 0) setErrors([]);
  };

  if (isVerifyingToken) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">
              Verifying Invitation
            </h2>
            <p className="text-slate-300">
              Please wait while we verify your invitation link...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !email) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500/20 rounded-full mb-4">
              <Mail className="h-8 w-8 text-red-400" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">
              Invalid Invitation
            </h2>
            <p className="text-slate-300 mb-4">{error}</p>
            <AnimatedButton
              variant="primary"
              onClick={() => router.push("https://www.pulsenow.io")}
              disabled={isLoading}
            >
              Return to Homepage
            </AnimatedButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500/20 rounded-full mb-4">
              <Mail className="h-8 w-8 text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-3">
              Welcome to Pulse Beta V1
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Your email has been verified from our waitlist. Create your
              password to complete your account.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-red-300 text-sm text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field - Pre-filled dari token */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  readOnly
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-slate-300 cursor-not-allowed focus:outline-none focus:ring-1 focus:ring-white/30"
                  placeholder="your@email.com"
                />
              </div>
              <p className="text-xs text-slate-400 mt-1">
                This email is verified from our waitlist
              </p>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-white"
                  placeholder="Enter your password"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Create Account Button */}
            <AnimatedButton
              type="submit"
              variant="primary"
              className="w-full mt-6"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </AnimatedButton>
          </form>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-slate-400 text-xs">
              By creating an account, you agree to our Terms of Service and
              Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
