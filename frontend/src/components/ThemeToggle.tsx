"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-16 h-8 rounded-full bg-neutral-800/20" />; // skeleton
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex items-center w-16 h-8 rounded-full p-1 cursor-pointer transition-colors"
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--card-border)",
        boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)"
      }}
      aria-label="Toggle theme"
    >
      <div className="w-full flex justify-between items-center px-1">
        <Moon className="w-3.5 h-3.5 text-indigo-400 opacity-70" />
        <Sun className="w-3.5 h-3.5 text-yellow-500 opacity-70" />
      </div>

      <motion.div
        className="absolute left-1 top-1 w-6 h-6 rounded-full flex items-center justify-center shadow-md bg-white dark:bg-neutral-800"
        animate={{
          x: isDark ? 0 : 32, // Move right if light mode
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5 text-indigo-500" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-yellow-500" />
        )}
      </motion.div>
    </button>
  );
}
