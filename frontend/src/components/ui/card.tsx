"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
  glass?: boolean;
}

export function Card({ className, glass = true, children, ...props }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={cn(
        "rounded-2xl p-6 relative overflow-hidden transition-colors duration-300",
        glass
          ? "glass-panel"
          : "bg-[var(--card-bg)] border border-[var(--card-border)]",
        className
      )}
      style={{ backgroundColor: glass ? undefined : 'var(--card-bg)', borderColor: glass ? undefined : 'var(--card-border)' }}
      {...props}
    >
      {/* Subtle glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-500 rounded-2xl" />
      <div className="relative z-10">{children as React.ReactNode}</div>
    </motion.div>
  );
}
