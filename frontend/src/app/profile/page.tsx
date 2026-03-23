"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  UserCircle, Mail, MapPin, GraduationCap, Edit3,
  Briefcase, BookOpen, Save, X, CheckCircle, Plus
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { fetchUserProfile, updateUserProfile, fetchSkillSuggestions, addSkill } from "@/lib/api";
import { getStoredUser, setStoredUser } from "@/lib/auth";

const YEAR_OPTIONS = ["1st", "2nd", "3rd", "4th"];

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  // Add Skill State
  const [addingSkill, setAddingSkill] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const [skillError, setSkillError] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = getStoredUser();
    // Use stored user id if available, otherwise fetch latest
    const uid = stored?.id;
    fetchUserProfile(uid)
      .then(data => { setUser(data); setForm(data); setLoading(false); })
      .catch(() => setLoading(false));

    fetchSkillSuggestions().then(setSuggestions).catch(console.error);
  }, []);

  // Handle outside click for autocomplete dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setFilteredSuggestions([]);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const set = (k: string, v: string) => setForm((f: any) => ({ ...f, [k]: v }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await updateUserProfile(user.id, {
        name: form.name, email: form.email, year: form.year,
        branch: form.branch, college: form.college,
        careerGoal: form.careerGoal, bio: form.bio,
      });
      // Keep existing skills and deadlines in the object
      const finalUser = { ...user, ...updated };
      setUser(finalUser);
      setStoredUser(finalUser);
      setEditing(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Failed to save profile", err);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => { setForm(user); setEditing(false); };

  const handleSkillInputChange = (val: string) => {
    setSkillInput(val);
    setSkillError("");
    if (val.trim() === "") {
      setFilteredSuggestions([]);
    } else {
      const matches = suggestions.filter(s => s.toLowerCase().includes(val.toLowerCase()) && s.toLowerCase() !== val.toLowerCase());
      setFilteredSuggestions(matches);
    }
  };

  const handleAddSkill = async (skillName: string) => {
    if (!skillName.trim() || !user?.id) return;
    setSkillError("");
    
    try {
      const newSkill = await addSkill(user.id, skillName);
      // Update UI optimistically
      const updatedSkills = [...(user.skills || []), newSkill];
      const updatedUser = { ...user, skills: updatedSkills };
      setUser(updatedUser);
      setStoredUser(updatedUser);
      
      // Reset input
      setSkillInput("");
      setAddingSkill(false);
      
      // Update suggestions if it's a completely new skill
      if (!suggestions.some(s => s.toLowerCase() === skillName.toLowerCase())) {
        setSuggestions([...suggestions, skillName]);
      }
    } catch (err: any) {
      setSkillError(err.response?.data?.message || "Failed to add skill.");
    }
  };

  const initials = user?.name
    ? user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const inputStyle = {
    backgroundColor: "var(--surface)", border: "1px solid var(--card-border)",
    color: "var(--foreground)", borderRadius: "12px",
    padding: "10px 14px", fontSize: "14px", width: "100%",
    outline: "none", transition: "border-color 0.2s"
  };

  if (loading) {
    return (
      <main className="min-h-screen" style={{ backgroundColor: "var(--background)" }}>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen relative selection:bg-pink-500/30" style={{ backgroundColor: "var(--background)" }}>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-16 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          {/* Saved toast */}
          <AnimatePresence>
            {saved && (
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                className="fixed top-24 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-white shadow-lg"
                style={{ background: "linear-gradient(135deg, #059669, #047857)" }}>
                <CheckCircle className="w-4 h-4" />
                Profile saved successfully!
              </motion.div>
            )}
          </AnimatePresence>

          {/* Profile Header Card */}
          <Card className="mb-8" style={{ borderTop: "4px solid #ec4899" }}>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black text-white shadow-lg"
                  style={{ background: "linear-gradient(135deg, #8b5cf6, #ec4899)" }}>
                  {initials}
                </div>
                {!editing && (
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition"
                    style={{ backgroundColor: "var(--card-bg)", border: "1px solid var(--card-border)" }}
                    onClick={() => setEditing(true)}>
                    <Edit3 className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                  </div>
                )}
              </div>

              {/* Info or Edit form */}
              <div className="flex-1 min-w-0">
                {editing ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium mb-1 block" style={{ color: "var(--muted-foreground)" }}>Full Name</label>
                        <input value={form.name || ""} onChange={e => set("name", e.target.value)} style={inputStyle} />
                      </div>
                      <div>
                        <label className="text-xs font-medium mb-1 block" style={{ color: "var(--muted-foreground)" }}>Email</label>
                        <input type="email" value={form.email || ""} onChange={e => set("email", e.target.value)} style={inputStyle} />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block" style={{ color: "var(--muted-foreground)" }}>Career Goal</label>
                      <input value={form.careerGoal || ""} onChange={e => set("careerGoal", e.target.value)} style={inputStyle} />
                    </div>
                  </div>
                ) : (
                  <>
                    <h1 className="text-3xl font-bold mb-1">{user?.name}</h1>
                    <p className="text-xl mb-3" style={{ color: "var(--muted-foreground)" }}>{user?.careerGoal}</p>
                    <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--muted-foreground)" }}>
                      <div className="flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-pink-400" />
                        {user?.year} Year, {user?.branch}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-pink-400" />
                        {user?.college}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-4 h-4 text-pink-400" />
                        {user?.email}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex gap-2 shrink-0">
                {editing ? (
                  <>
                    <motion.button onClick={handleSave} disabled={saving}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white disabled:opacity-50"
                      style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}>
                      <Save className="w-4 h-4" />
                      {saving ? "Saving..." : "Save"}
                    </motion.button>
                    <Button variant="ghost" className="flex items-center gap-2 text-sm" onClick={handleCancel}>
                      <X className="w-4 h-4" /> Cancel
                    </Button>
                  </>
                ) : (
                  <Button variant="secondary" className="flex items-center gap-2 text-sm"
                    onClick={() => setEditing(true)}>
                    <Edit3 className="w-4 h-4" /> Edit Profile
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* About / Bio */}
            <Card>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-purple-400" />
                About Me
              </h2>
              {editing ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium mb-1 block" style={{ color: "var(--muted-foreground)" }}>Bio</label>
                    <textarea rows={3} value={form.bio || ""} onChange={e => set("bio", e.target.value)}
                      style={{ ...inputStyle, resize: "none" as any }} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium mb-1 block" style={{ color: "var(--muted-foreground)" }}>Year</label>
                      <select value={form.year || ""} onChange={e => set("year", e.target.value)}
                        style={{ ...inputStyle, appearance: "none" as any }}>
                        {YEAR_OPTIONS.map(y => <option key={y} value={y}>{y} Year</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block" style={{ color: "var(--muted-foreground)" }}>Branch</label>
                      <input value={form.branch || ""} onChange={e => set("branch", e.target.value)} style={inputStyle} />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-1 block" style={{ color: "var(--muted-foreground)" }}>College</label>
                    <input value={form.college || ""} onChange={e => set("college", e.target.value)} style={inputStyle} />
                  </div>
                </div>
              ) : (
                <>
                  <p className="leading-relaxed mb-6 text-sm" style={{ color: "var(--muted-foreground)" }}>
                    {user?.bio || "No bio added yet. Click Edit Profile to add one."}
                  </p>
                  <h3 className="font-semibold text-sm mb-3">Education</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-blue-400 shrink-0" />
                      <span style={{ color: "var(--muted-foreground)" }}>{user?.branch}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                      <span style={{ color: "var(--muted-foreground)" }}>{user?.college}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-purple-400 shrink-0" />
                      <span style={{ color: "var(--muted-foreground)" }}>{user?.year} Year Student</span>
                    </div>
                  </div>
                </>
              )}
            </Card>

            {/* Top Skills */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <UserCircle className="w-5 h-5 text-blue-400" />
                  Top Skills
                </h2>
                {!addingSkill && (
                  <Button variant="ghost" className="h-8 px-3 gap-1 text-xs" onClick={() => setAddingSkill(true)}>
                    <Plus className="w-3.5 h-3.5" /> Add Skill
                  </Button>
                )}
              </div>

              {/* Add Skill Form */}
              <AnimatePresence>
                {addingSkill && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mb-4">
                    <div className="flex gap-2 relative" ref={dropdownRef}>
                      <div className="flex-1 relative">
                        <input
                          autoFocus
                          placeholder="e.g. React, Python, Figma..."
                          value={skillInput}
                          onChange={(e) => handleSkillInputChange(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleAddSkill(skillInput);
                            if (e.key === "Escape") setAddingSkill(false);
                          }}
                          style={inputStyle}
                        />
                        {/* Autocomplete Dropdown */}
                        {filteredSuggestions.length > 0 && (
                          <div className="absolute top-11 left-0 right-0 z-50 rounded-xl shadow-xl overflow-hidden" 
                               style={{ backgroundColor: "var(--surface)", border: "1px solid var(--card-border)" }}>
                            {filteredSuggestions.map((s, i) => (
                              <div key={i} className="px-4 py-2 text-sm cursor-pointer hover:bg-blue-500/10 transition"
                                   onClick={() => {
                                     setSkillInput(s);
                                     setFilteredSuggestions([]);
                                     handleAddSkill(s);
                                   }}>
                                {s}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <Button variant="primary" className="shrink-0" onClick={() => handleAddSkill(skillInput)}>
                        Add
                      </Button>
                      <Button variant="ghost" className="shrink-0" onClick={() => { setAddingSkill(false); setSkillInput(""); setSkillError(""); }}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    {skillError && <p className="text-red-400 text-xs mt-1 px-1">{skillError}</p>}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-3">
                {user?.skills?.length > 0 ? (
                  user.skills.slice(0, 6).map((skill: any, i: number) => (
                    <div key={i} className="flex justify-between items-center p-3 rounded-xl"
                      style={{ backgroundColor: "var(--surface)", border: "1px solid var(--card-border)" }}>
                      <span className="font-medium text-sm">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(d => (
                            <div key={d} className={`w-2 h-2 rounded-full ${d <= skill.level ? "bg-blue-500" : ""}`}
                              style={d > skill.level ? { backgroundColor: "var(--card-border)" } : {}} />
                          ))}
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-lg"
                          style={{ backgroundColor: "var(--muted)", color: "var(--muted-foreground)" }}>
                          L{skill.level}/5
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    No skills recorded yet. Visit the Skills page to add some.
                  </p>
                )}
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
