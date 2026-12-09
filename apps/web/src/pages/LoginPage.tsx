// apps/web/src/pages/LoginPage.tsx
// Minimal centered Sign In page with quick role switcher

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, AlertCircle } from "lucide-react";
import { useAuth, type UserRole } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

const DEMO_USERS: Array<{
  role: UserRole;
  label: string;
  email: string;
  password: string;
}> = [
  {
    role: "STOREKEEPER",
    label: "Storekeeper",
    email: "storekeeper@stocksense.health",
    password: "inventory2026",
  },
  {
    role: "ADMIN",
    label: "Admin",
    email: "admin@stocksense.health",
    password: "admin2026",
  },
  {
    role: "ANALYST",
    label: "Analyst",
    email: "analyst@stocksense.health",
    password: "analyst2026",
  },
  {
    role: "VIEWER",
    label: "Auditor",
    email: "auditor@stocksense.health",
    password: "auditor2026",
  },
];

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState<UserRole>("STOREKEEPER");
  const [email, setEmail] = useState(DEMO_USERS[0].email);
  const [password, setPassword] = useState(DEMO_USERS[0].password);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectUser = (demo: (typeof DEMO_USERS)[number]) => {
    setSelectedRole(demo.role);
    setEmail(demo.email);
    setPassword(demo.password);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);

    if (result.success) {
      navigate("/recommendations");
    } else {
      setError(result.error || "Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] text-[#171717] dark:text-[#f5f5f5] flex flex-col selection:bg-[#171717] selection:text-white dark:selection:bg-[#f5f5f5] dark:selection:text-[#0a0a0a]">
      {/* Minimal Top Back Link */}
      <div className="p-6 sm:p-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#525252] dark:text-[#a3a3a3] hover:text-[#171717] dark:hover:text-[#f5f5f5] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
      </div>

      {/* Centered Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-[460px] space-y-7">
          {/* Header */}
          <div className="space-y-2 text-center">
            <img
              src="/logo.svg"
              alt="StockSense"
              width={32}
              height={32}
              className="w-8 h-8 rounded mx-auto mb-3.5"
            />
            <h1 className="font-heading text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-[#171717] dark:text-[#f5f5f5]">
              Sign in to StockSense
            </h1>
            <p className="text-sm text-[#525252] dark:text-[#a3a3a3]">
              Choose a demo role or enter your credentials.
            </p>
          </div>

          {/* Card */}
          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-[#ebebeb] dark:border-[#262626] p-8 sm:p-10 space-y-6">
            {/* Clean 1-Click User / Role Selector */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-[#737373] dark:text-[#a3a3a3]">
                Sign in as
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DEMO_USERS.map((demo) => {
                  const active = selectedRole === demo.role;
                  return (
                    <button
                      key={demo.role}
                      type="button"
                      onClick={() => handleSelectUser(demo)}
                      className={`h-9 px-2.5 rounded-md text-xs font-medium border transition-colors ${
                        active
                          ? "bg-[#171717] dark:bg-[#f5f5f5] text-white dark:text-[#0a0a0a] border-[#171717] dark:border-[#f5f5f5]"
                          : "bg-[#fafafa] dark:bg-[#0f0f0f] text-[#525252] dark:text-[#a3a3a3] border-[#ebebeb] dark:border-[#262626] hover:text-[#171717] dark:hover:text-[#f5f5f5] hover:border-[#d4d4d4] dark:hover:border-[#404040]"
                      }`}
                    >
                      {demo.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <div className="rounded-md bg-[#fff1f2] dark:bg-[#2b1114] border border-[#ffe4e6] dark:border-[#4c1d24] px-3.5 py-2.5 text-xs text-[#e11d48] dark:text-[#fda4af] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-[13px] font-medium text-[#171717] dark:text-[#e5e5e5]"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="h-11 px-3.5 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-[13px] font-medium text-[#171717] dark:text-[#e5e5e5]"
                >
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-11 px-3.5 pr-11 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 px-3.5 flex items-center text-[#737373] hover:text-[#171717] dark:hover:text-[#f5f5f5] transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isLoading}
                className="w-full h-11 text-sm mt-1"
              >
                {isLoading ? "Signing in…" : "Sign in"}
              </Button>
            </form>
          </div>

          {/* Bottom Link */}
          <p className="text-center text-sm text-[#737373] dark:text-[#a3a3a3]">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-[#171717] dark:text-[#f5f5f5] hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
