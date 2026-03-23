"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchOpportunityById } from "@/lib/api";
import { useEffect, useState } from "react";
import { ArrowLeft, Briefcase, Calendar, Link as LinkIcon, Building2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function OpportunityDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [opp, setOpp] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchOpportunityById(id)
      .then(data => {
        setOpp(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching opportunity", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[var(--background)] relative flex items-center justify-center">
        <Navbar />
        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full" />
      </main>
    );
  }

  if (!opp) {
    return (
      <main className="min-h-screen bg-[var(--background)] relative pt-32 text-center">
        <Navbar />
        <h1 className="text-3xl text-white font-bold">Opportunity Not Found</h1>
        <Link href="/opportunities">
           <Button className="mt-6" variant="secondary">Back to Opportunities</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--background)] relative selection:bg-purple-500/30">
       <div className="absolute top-0 -left-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[128px] opacity-10 pointer-events-none" />
      
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-16 relative z-10">
        <Link href="/opportunities" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition group mb-8">
           <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" /> 
           Back to opportunities
        </Link>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
           <Card className="border-t-4 border-t-blue-500 p-8 md:p-10 mb-8 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <Building2 className="w-48 h-48" />
              </div>
              
              <div className="relative z-10">
                  <div className="flex flex-wrap gap-2 mb-4">
                     <span className="px-3 py-1 text-sm rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20 font-medium">
                        {opp.type}
                     </span>
                     <span className="px-3 py-1 text-sm rounded-md bg-white/5 border border-white/10 text-neutral-300 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Deadline: <span className="text-red-400 font-semibold">{new Date(opp.deadlineDate).toLocaleDateString()}</span>
                     </span>
                  </div>

                  <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
                     {opp.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-4 py-6 border-y border-neutral-800 mb-8">
                     <Button 
                       variant="primary" 
                       className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg shadow-[0_0_20px_rgba(37,99,235,0.3)] gap-2"
                       onClick={() => window.open(opp.link, "_blank")}
                     >
                       <Briefcase className="w-5 h-5" />
                       Apply Externally
                     </Button>
                     <Button 
                       variant="secondary" 
                       className="h-12 px-6 gap-2"
                       onClick={() => window.open(opp.link, "_blank")}
                     >
                        <LinkIcon className="w-5 h-5" />
                        Website Link
                     </Button>
                  </div>

                  <h3 className="text-xl font-bold mb-4 text-white">About the Opportunity</h3>
                  <div className="prose prose-invert max-w-none prose-p:text-neutral-300 prose-p:leading-relaxed">
                     <p>{opp.description}</p>
                     
                     <p className="mt-4 text-sm text-neutral-500">
                        * Note: This is a verified opportunity curated by the SGCC AI tracking system. Ensure your profile skills match the requirements before applying externally.
                     </p>
                  </div>
              </div>
           </Card>
        </motion.div>
      </div>
    </main>
  );
}
