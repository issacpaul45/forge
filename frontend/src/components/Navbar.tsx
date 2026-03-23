"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { clearToken, getStoredUser, isAuthenticated } from "@/lib/auth";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    if (isAuthenticated()) {
      setUser(getStoredUser());
    }
  }, []);

  const handleLogout = () => {
    clearToken();
    router.replace("/login");
  };

  const initials = user?.name
    ? user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-6 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold flex items-center space-x-2">
          <img src="/logo.png" alt="Forge Logo" className="h-8 object-contain scale-[1.75] md:scale-[2] origin-left" />
        </Link>

        <div className="hidden md:flex space-x-8 text-sm font-medium" style={{ color: "var(--muted-foreground)" }}>
          <Link href="/" className="hover:opacity-80 transition">Dashboard</Link>
          <Link href="/opportunities" className="hover:opacity-80 transition">Opportunities</Link>
          {mounted && user && (
            <>
              <Link href="/skills" className="hover:opacity-80 transition">Skills</Link>
              <Link href="/calendar" className="hover:opacity-80 transition">Calendar</Link>
              <Link href="/profile" className="hover:opacity-80 transition">Profile</Link>
            </>
          )}
        </div>

        <div className="flex items-center space-x-2">
          {/* Theme toggle */}
          {mounted && <ThemeToggle />}

          {/* User avatar or Sign In */}
          {mounted && user ? (
            <Link href="/profile"
              className="w-9 h-9 rounded-full font-bold flex items-center justify-center text-sm text-white"
              style={{ background: "linear-gradient(135deg, #8b5cf6, #ec4899)" }}
              title={user.name}
            >
              {initials}
            </Link>
          ) : mounted ? (
            <Link href="/login" className="px-4 py-2 text-sm font-semibold text-white rounded-xl shadow-lg transition hover:scale-105"
              style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}>
              Sign In
            </Link>
          ) : null}

          {/* Logout */}
          {mounted && user && (
            <button
              onClick={handleLogout}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-200"
              style={{ backgroundColor: "var(--surface)", border: "1px solid var(--card-border)" }}
              aria-label="Logout"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
