"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Filter, Briefcase, GraduationCap, Code2, Trophy, Clock, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { fetchOpportunities } from "@/lib/api";
import Link from "next/link";

const categories = [
  { id: "all", label: "All Opportunities", icon: Briefcase },
  { id: "internships", label: "Internships", icon: Briefcase },
  { id: "hackathons", label: "Hackathons", icon: Code2 },
  { id: "scholarships", label: "Scholarships", icon: GraduationCap },
  { id: "competitions", label: "Competitions", icon: Trophy },
];

export default function OpportunitiesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunities()
      .then(data => {
        setOpportunities(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching opportunities", err);
        setLoading(false);
      });
  }, []);

  const filteredOpps = opportunities.filter(opp => {
    const matchesCategory = activeCategory === "all" || opp.type.toLowerCase() === activeCategory.replace(/s$/, ''); // Quick naive plural match fix
    const matchesSearch = opp.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (opp.description && opp.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[var(--background)] relative selection:bg-purple-500/30">
       {/* Background gradients */}
       <div className="absolute top-40 -left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-[128px] opacity-20 pointer-events-none" />
      
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Curated <span className="gradient-text">Opportunities</span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-2xl">
            Discover internships, hackathons, and scholarships tailored to your skills and year of study.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by role, company, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900/50 border border-neutral-800 rounded-xl py-3 pl-12 pr-4 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition"
            />
          </div>
          <Button variant="secondary" className="gap-2 shrink-0 hidden md:flex">
            <Filter className="w-5 h-5" />
            Advanced Filters
          </Button>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-4 gap-3 mb-8 scrollbar-hide">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all ${
                  activeCategory === cat.id 
                    ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" 
                    : "bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-neutral-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Listings Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {loading ? (
             <div className="col-span-full py-20 text-center">
                <div className="animate-spin w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-neutral-400">Loading live opportunities...</p>
             </div>
          ) : filteredOpps.map((opp) => (
            <Card key={opp.id} className="flex flex-col h-full group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors mb-1">{opp.title}</h3>
                  <span className="px-2 py-1 text-xs rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20">
                     {opp.type}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-neutral-300" />
                </div>
              </div>
              
              <div className="flex-1 mb-6">
                <p className="text-neutral-400 text-sm line-clamp-3">{opp.description}</p>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex justify-between items-center">
                <div>
                  <p className="text-xs text-neutral-500 mb-1">Deadline</p>
                  <p className="text-sm font-medium text-red-400">{new Date(opp.deadlineDate).toLocaleDateString()}</p>
                </div>
                <Button variant="ghost" onClick={() => window.open(opp.link, "_blank")} className="px-4 py-2 hover:bg-blue-500/20 hover:text-blue-400 text-sm">
                  Apply Now
                </Button>
              </div>
            </Card>
          ))}
          
          {!loading && filteredOpps.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-neutral-600" />
              </div>
              <h3 className="text-xl font-bold text-neutral-300 mb-2">No opportunities found</h3>
              <p className="text-neutral-500">Try adjusting your search or filters.</p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
