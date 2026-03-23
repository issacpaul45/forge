"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Award, Rocket, Zap, TrendingUp, Book } from "lucide-react";

import { useState, useEffect } from "react";
import { fetchUserProfile, logPracticeSession } from "@/lib/api";
import { getStoredUser } from "@/lib/auth";

export default function SkillsPage() {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [practicingId, setPracticingId] = useState<number | null>(null);

  useEffect(() => {
    const user = getStoredUser();
    fetchUserProfile(user?.id)
      .then(data => {
        setSkills(data.skills || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching user skills", err);
        setLoading(false);
      });
  }, []);

  const handlePractice = async (skillId: number) => {
    setPracticingId(skillId);
    try {
      const updated = await logPracticeSession(skillId);
      setSkills(prev => prev.map(s => s.id === skillId ? { ...s, level: updated.level } : s));
    } catch (err) {
      console.error("Failed to log practice", err);
    } finally {
      setPracticingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--background)] relative selection:bg-emerald-500/30">
       {/* Background gradients */}
       <div className="absolute top-40 -right-20 w-72 h-72 bg-emerald-500 rounded-full mix-blend-screen filter blur-[128px] opacity-10 pointer-events-none" />
      
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Skill <span className="text-emerald-400">Tracker</span>
            </h1>
            <p className="text-neutral-400 text-lg max-w-2xl">
              Monitor your growth, complete learning paths, and benchmark yourself for top internships.
            </p>
          </div>
          <Button 
            className="bg-emerald-600 hover:bg-emerald-700 shadow-[0_0_20px_rgba(5,150,105,0.3)] gap-2 whitespace-nowrap"
            onClick={() => skills.length > 0 && handlePractice(skills[0].id)}
            disabled={practicingId !== null}
          >
            <Zap className="w-5 h-5" />
            {practicingId !== null ? "Logging..." : "Log Practice Session"}
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Skill Roadmaps */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="text-emerald-500" />
              Active Learning Paths
            </h2>
            
            {loading ? (
              <div className="py-20 text-center">
                <div className="animate-spin w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-neutral-400">Loading your skill profile...</p>
              </div>
            ) : skills.length === 0 ? (
               <p className="text-neutral-400">No skills logged yet. Start a learning path!</p>
            ) : skills.map((skill, i) => (
              <Card key={i} className="group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold group-hover:text-emerald-400 transition">{skill.name}</h3>
                    <p className="text-neutral-400 text-sm mt-1">Level {skill.level} of 5 mastered</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border-4 border-neutral-800 flex items-center justify-center relative">
                    <span className="text-xs font-bold">{(skill.level / 5) * 100}%</span>
                  </div>
                </div>
                
                <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden mb-6">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(skill.level / 5) * 100}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-emerald-500 rounded-full" 
                  />
                </div>

                <div className="flex justify-between items-center border-t border-neutral-800 pt-4">
                  <div className="flex -space-x-2">
                    {Array.from({ length: skill.level }).map((_, idx) => (
                      <div key={idx} className="w-8 h-8 rounded-full bg-blue-500/20 border border-black flex items-center justify-center text-[10px] font-bold">L{idx+1}</div>
                    ))}
                  </div>
                  <Button 
                    variant="secondary" 
                    className="text-sm gap-1 h-auto py-2 px-4"
                    onClick={() => handlePractice(skill.id)}
                    disabled={practicingId === skill.id || skill.level >= 5}
                  >
                    {practicingId === skill.id ? "Logging..." : skill.level >= 5 ? "Mastered ✓" : "Log Practice"}
                    {skill.level < 5 && <Zap className="w-4 h-4 ml-1" />}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Side Panel: Achievements & Daily Goals */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-emerald-900/40 to-black border-emerald-500/20">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-emerald-100">
                <Target className="text-emerald-400 w-5 h-5" />
                Daily Streak
              </h2>
              <div className="flex items-end gap-4 mb-6">
                <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-green-600">
                  12
                </span>
                <span className="text-emerald-200/60 font-medium mb-1">days</span>
              </div>
              <div className="flex justify-between mb-2">
                {['M','T','W','T','F','S','S'].map((day, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i < 5 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 'bg-neutral-800 text-neutral-500'}`}>
                    {day}
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Award className="text-yellow-500 w-5 h-5" />
                Recent Badges
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <Book className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">React Basics</h4>
                    <p className="text-xs text-neutral-500">Earned 2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Rocket className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">First Hackathon</h4>
                    <p className="text-xs text-neutral-500">Earned last week</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
