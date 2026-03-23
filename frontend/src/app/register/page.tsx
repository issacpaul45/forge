"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, Mail, Lock, GraduationCap, BookOpen, Briefcase, Eye, EyeOff, Zap } from "lucide-react";
import { registerUser } from "@/lib/api";
import { setToken, setStoredUser } from "@/lib/auth";
import { ThemeToggle } from "@/components/ThemeToggle";

const YEAR_OPTIONS = ["1st", "2nd", "3rd", "4th"];
const BRANCH_OPTIONS = [
  "Computer Science & Engineering",
  "Information Science",
  "Electronics & Communication Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Data Science",
  "Artificial Intelligence & ML",
  "Other",
];

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "", email: "", password: "", year: "1st",
    branch: BRANCH_OPTIONS[0], college: "", careerGoal: "", bio: ""
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token, user } = await registerUser(form);
      setToken(token);
      setStoredUser(user);
      router.replace("/");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    backgroundColor: "var(--surface)", border: "1px solid var(--card-border)", color: "var(--foreground)"
  };
  const inputClass = "w-full px-4 py-3 rounded-xl text-sm transition focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10 relative overflow-hidden"
      style={{ backgroundColor: "var(--background)" }}>

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-[100px] bg-purple-500" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-10 blur-[100px] bg-blue-500" />
      </div>

      {/* Theme Toggle in top right */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/">
            <div className="flex justify-center mb-4">
              <img src="/logo.png" alt="Forge Logo" className="h-28 md:h-32 object-contain" />
            </div>
          </Link>
          <h1 className="text-3xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Create your account</h1>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>Start your career journey today</p>
        </div>

        <div className="glass-panel rounded-2xl p-8">
          <form onSubmit={handleRegister} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                <input type="text" required value={form.name} onChange={e => set("name", e.target.value)}
                  placeholder="John Doe" className={`${inputClass} pl-11`} style={inputStyle} />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                <input type="email" required value={form.email} onChange={e => set("email", e.target.value)}
                  placeholder="you@college.edu" className={`${inputClass} pl-11`} style={inputStyle} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                <input type={showPw ? "text" : "password"} required minLength={6}
                  value={form.password} onChange={e => set("password", e.target.value)}
                  placeholder="Min. 6 characters" className={`${inputClass} pl-11 pr-12`} style={inputStyle} />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Year + Branch */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>Year</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                  <select value={form.year} onChange={e => set("year", e.target.value)}
                    className={`${inputClass} pl-10 appearance-none`} style={inputStyle}>
                    {YEAR_OPTIONS.map(y => <option key={y} value={y}>{y} Year</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>Branch</label>
                <div className="relative">
                  <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                  <select value={form.branch} onChange={e => set("branch", e.target.value)}
                    className={`${inputClass} pl-10 appearance-none`} style={inputStyle}>
                    {BRANCH_OPTIONS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* College */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>College / University</label>
              <input type="text" required value={form.college} onChange={e => set("college", e.target.value)}
                placeholder="e.g. PES University, Bangalore" className={inputClass} style={inputStyle} />
            </div>

            {/* Career Goal */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>Career Goal</label>
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                <input type="text" required value={form.careerGoal} onChange={e => set("careerGoal", e.target.value)}
                  placeholder="e.g. Software Engineer at a product company"
                  className={`${inputClass} pl-11`} style={inputStyle} />
              </div>
            </div>

            {/* Bio (optional) */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>
                Short Bio <span className="text-xs opacity-60">(optional)</span>
              </label>
              <textarea rows={2} value={form.bio} onChange={e => set("bio", e.target.value)}
                placeholder="Tell us about yourself..."
                className={`${inputClass} resize-none`} style={inputStyle} />
            </div>

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                {error}
              </motion.p>
            )}

            <motion.button type="submit" disabled={loading}
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
              className="w-full py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}>
              {loading ? "Creating account..." : "Create Account →"}
            </motion.button>
          </form>

          <div className="mt-6 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
            Already have an account?{" "}
            <Link href="/login" className="text-blue-400 hover:text-blue-300 font-medium transition">Sign in</Link>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
