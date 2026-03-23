"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { api, fetchRecommendations } from "@/lib/api";
import { useEffect, useState } from "react";
import { 
  Calendar, 
  Briefcase, 
  Trophy, 
  GraduationCap, 
  Target,
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function Home() {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    import("@/lib/auth").then(({ isAuthenticated, getStoredUser }) => {
      if (!isAuthenticated()) {
        setLoading(false);
        return;
      }
      const user = getStoredUser();
      const userId = user?.id || 2; // fallback to 2 for DB seeding purposes if needed
      
      fetchRecommendations(userId)
        .then(data => {
          setRecommendations(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to fetch recommendations:", err);
          setLoading(false);
        });
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <main className="min-h-screen bg-[var(--background)] relative selection:bg-blue-500/30">
      {/* Background gradients */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-blob" />
      <div className="absolute top-0 -right-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-blob animation-delay-2000" />
      
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
            Your Career <br/>
            <span className="gradient-text">Command Centre</span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-2xl">
            Track internships, hackathons, and skills in one unified, AI-curated workspace designed exclusively for students.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/skills">
              <Button variant="primary" className="gap-2">
                <Sparkles className="w-5 h-5" />
                Generate Roadmap
              </Button>
            </Link>
            <Link href="/opportunities">
              <Button variant="secondary" className="gap-2">
                Explore Opportunities
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Bento Grid layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {/* Upcoming Deadlines */}
          <Card className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 min-h-[300px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                Upcoming Deadlines
              </h2>
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-500/20 text-blue-300">
                Action Required
              </span>
            </div>
            <div className="space-y-4">
              {[
                { title: "Google STEP Internship", due: "Tomorrow", type: "Internship" },
                { title: "SIH 2026 Ideation Phase", due: "in 3 days", type: "Hackathon" },
                { title: "GHC Scholarship Application", due: "in 5 days", type: "Scholarship" }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-white/5 hover:bg-white/10 transition group cursor-pointer border border-white/5">
                  <div>
                    <h3 className="font-medium group-hover:text-blue-400 transition">{item.title}</h3>
                    <p className="text-sm text-neutral-400">{item.type}</p>
                  </div>
                  <div className="text-right">
                    <p className={item.due === "Tomorrow" ? "text-red-400 text-sm font-medium" : "text-neutral-300 text-sm"}>
                      {item.due}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Skill Progress */}
          <Card className="col-span-1 md:col-span-1 lg:col-span-2 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition">
              <Target className="w-24 h-24" />
            </div>
            <h2 className="text-xl font-bold flex items-center gap-2 mb-6 relative z-10">
              <Target className="w-5 h-5 text-purple-400" />
              Skill Progress
            </h2>
            <div className="space-y-4 relative z-10">
              {[
                { skill: "Data Structures", progress: 65, color: "bg-blue-500" },
                { skill: "System Design", progress: 40, color: "bg-purple-500" },
                { skill: "Next.js & React", progress: 85, color: "bg-emerald-500" }
              ].map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-neutral-300">{skill.skill}</span>
                    <span className="text-neutral-400">{skill.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className={`h-full ${skill.color} rounded-full`} style={{ width: `${skill.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Stats/Widgets */}
          <Card className="flex flex-col justify-center items-center text-center p-8">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-3xl font-bold mb-1">12</h3>
            <p className="text-sm text-neutral-400">Applications Sent</p>
          </Card>

          <Card className="flex flex-col justify-center items-center text-center p-8">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-3xl font-bold mb-1">3</h3>
            <p className="text-sm text-neutral-400">Competitions Won</p>
          </Card>

          {/* AI Recommendations Highlight */}
          <Card className="col-span-1 md:col-span-3 lg:col-span-4 bg-gradient-to-br from-blue-900/40 to-purple-900/40 border-blue-500/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2 mb-2 text-blue-100">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  AI Recommended Match
                </h2>
                
                {loading ? (
                  <p className="text-blue-200/70 animate-pulse">Analyzing your profile for the perfect match...</p>
                ) : recommendations.length > 0 ? (
                  <p className="text-blue-200/70 max-w-xl">
                    Based on your skills, we strongly recommend applying for the <strong>{recommendations[0]?.title ?? 'Next.js Frontend Internship'}</strong> at {recommendations[0]?.company ?? 'Vercel'}.
                  </p>
                ) : (
                  <p className="text-blue-200/70 max-w-xl">
                    Sign in and complete your profile to get personalized AI-curated internship and hackathon recommendations!
                  </p>
                )}
              </div>
              <Link href="/opportunities">
                <Button variant="primary" className="w-full md:w-auto shrink-0 bg-blue-500 hover:bg-blue-600">
                  {recommendations.length > 0 ? "View Opportunity" : "Explore Opportunities"}
                </Button>
              </Link>
            </div>
          </Card>

        </motion.div>
      </div>
    </main>
  );
}
