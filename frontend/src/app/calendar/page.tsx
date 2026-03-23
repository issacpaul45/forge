"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Clock, Bell, Plus, ChevronLeft, ChevronRight, X, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { fetchUserProfile, createDeadline, markDeadlineComplete } from "@/lib/api";
import { getStoredUser } from "@/lib/auth";

export default function CalendarPage() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  const [deadlines, setDeadlines] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadDeadlines = () => {
    const user = getStoredUser();
    fetchUserProfile(user?.id)
      .then(data => {
        setDeadlines(data.deadlines || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching deadlines", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadDeadlines();
  }, []);

  const handleAddDeadline = async () => {
    if (!newTitle || !newDate) return;
    setSubmitting(true);
    try {
      const user = getStoredUser();
      await createDeadline(newTitle, newDate, user?.id);
      setNewTitle("");
      setNewDate("");
      setShowModal(false);
      setLoading(true);
      loadDeadlines();
    } catch (err) {
      console.error("Failed to add deadline", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleMarkComplete = async (id: number) => {
    try {
      await markDeadlineComplete(id);
      setDeadlines(prev => prev.map(d => d.id === id ? { ...d, isCompleted: true } : d));
    } catch (err) {
      console.error("Failed to mark complete", err);
    }
  };

  const renderCalendarDays = () => {
    const dates = [];
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();

    for (let i = 1; i <= 31; i++) {
      const dayDeadlines = deadlines.filter(d => {
        const dDate = new Date(d.dueDate);
        return dDate.getDate() === i && dDate.getMonth() === currentMonth && dDate.getFullYear() === currentYear;
      });

      dates.push(
        <div key={i} className={`h-24 p-2 border border-white/5 dark:border-white/5 relative group hover:bg-white/5 dark:hover:bg-white/5 transition cursor-pointer ${i === new Date().getDate() ? 'bg-blue-500/10' : ''}`}>
          <span className={`text-sm font-medium ${i === new Date().getDate() ? 'text-blue-400' : 'text-neutral-500 group-hover:text-white dark:group-hover:text-white'}`}>
            {i}
          </span>
          {dayDeadlines.length > 0 && (
            <div className="absolute bottom-2 left-2 right-2 flex flex-col gap-1">
              {dayDeadlines.map((dl, idx) => (
                <div key={idx} className="h-1.5 w-full bg-red-500 rounded-full" title={dl.title} />
              ))}
            </div>
          )}
        </div>
      );
    }
    return dates;
  };

  return (
    <main className="min-h-screen bg-[var(--background)] relative selection:bg-red-500/30">
       <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-500/20 rounded-full mix-blend-screen filter blur-[128px] pointer-events-none" />
      
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 flex items-center gap-4">
               Deadline <span className="text-red-400">Calendar</span>
            </h1>
            <p className="text-neutral-400 text-lg max-w-2xl">
              Never miss an opportunity. Manage your application deadlines and set automated reminders.
            </p>
          </div>
          <Button 
            className="bg-red-600 hover:bg-red-700 shadow-[0_0_20px_rgba(220,38,38,0.3)] gap-2 whitespace-nowrap"
            onClick={() => setShowModal(true)}
          >
            <Plus className="w-5 h-5" />
            Add Deadline
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Calendar View */}
          <Card className="lg:col-span-3 p-0 overflow-hidden">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-4 text-xl font-bold">
                <Button variant="ghost" className="px-2 py-2"><ChevronLeft className="w-5 h-5" /></Button>
                March 2026
                <Button variant="ghost" className="px-2 py-2"><ChevronRight className="w-5 h-5" /></Button>
              </div>
              <div className="flex gap-2 bg-neutral-900 rounded-lg p-1">
                <button className="px-4 py-1.5 rounded-md bg-neutral-800 text-sm font-medium">Month</button>
                <button className="px-4 py-1.5 rounded-md text-neutral-400 hover:text-white text-sm font-medium">Week</button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 bg-neutral-900/50">
              {days.map(day => (
                <div key={day} className="py-3 text-center text-xs font-semibold text-neutral-500 tracking-wider">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 border-t border-l border-white/5">
              {Array.from({length: 4}).map((_, i) => (
                <div key={`empty-${i}`} className="h-24 border-r border-b border-white/5 bg-neutral-900/20" />
              ))}
              {renderCalendarDays()}
               {Array.from({length: 7}).map((_, i) => (
                <div key={`next-${i}`} className="h-24 border-r border-b border-white/5 bg-neutral-900/20" />
              ))}
            </div>
          </Card>

          {/* Upcoming Sidebar */}
          <div className="space-y-6">
            <Card>
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Bell className="w-5 h-5 text-red-400" />
                Upcoming Deadlines
              </h2>
              
              <div className="space-y-4">
                {loading ? (
                    <p className="text-neutral-400 animate-pulse text-sm">Loading deadlines...</p>
                ) : deadlines.filter(d => !d.isCompleted).length === 0 ? (
                    <p className="text-neutral-500 text-sm">No upcoming deadlines. You&apos;re all clear!</p>
                ) : deadlines.filter(d => !d.isCompleted).slice(0, 5).map((dl, i) => (
                  <div key={dl.id} className={`p-4 rounded-xl border transition ${dl.isCompleted ? 'bg-green-500/10 border-green-500/20 opacity-60' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-sm">{dl.title}</h4>
                      <span className="text-xs text-neutral-400">{new Date(dl.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-neutral-500 mb-3">
                      <Clock className="w-4 h-4" /> {new Date(dl.dueDate).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {!dl.isCompleted && (
                      <Button 
                        className={`w-full py-2 h-auto text-sm gap-2 ${i === 0 ? 'bg-red-600 hover:bg-red-700' : ''}`}
                        variant={i === 0 ? "primary" : "secondary"}
                        onClick={() => handleMarkComplete(dl.id)}
                      >
                        <Check className="w-4 h-4" />
                        Mark Complete
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Add Deadline Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="rounded-2xl p-8 w-full max-w-lg shadow-2xl"
              style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--card-border)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Add New Deadline</h2>
                <button onClick={() => setShowModal(false)} className="text-neutral-400 hover:opacity-70 transition">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>Deadline Title</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Google STEP Application"
                    className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                    style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--card-border)', color: 'var(--foreground)' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>Due Date & Time</label>
                  <input
                    type="datetime-local"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                    style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--card-border)', color: 'var(--foreground)' }}
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <Button 
                  variant="secondary" 
                  className="flex-1"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-red-600 hover:bg-red-700 gap-2"
                  onClick={handleAddDeadline}
                  disabled={submitting || !newTitle || !newDate}
                >
                  {submitting ? "Saving..." : "Add Deadline"}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
