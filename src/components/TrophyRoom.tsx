import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Award, Calendar, Plus, MessageSquare, BookOpen, Star, Flame, Zap, Droplet, User, Heart, Image as ImageIcon } from "lucide-react";
import { Badge, JournalEntry, PlayerProfile } from "../types";

interface TrophyRoomProps {
  player: PlayerProfile;
  badges: Badge[];
  journal: JournalEntry[];
  onAddJournalEntry: (entry: Omit<JournalEntry, "id">) => void;
}

// Icon helper to render the correct Lucide icon
function BadgeIcon({ iconName, className }: { iconName: string; className?: string }) {
  const props = { className: className || "w-6 h-6" };
  switch (iconName) {
    case "Zap":
      return <Zap {...props} />;
    case "Droplet":
      return <Droplet {...props} />;
    case "Flame":
      return <Flame {...props} />;
    case "Trophy":
    default:
      return <Trophy {...props} />;
  }
}

// MOCK PHOTO PRESETS so parents doesn't need to actually input raw image URLs
const PHOTO_PRESETS = [
  { url: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=60", label: "⚽ Backyard Practice" },
  { url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&auto=format&fit=crop&q=60", label: "🏆 Game Day Kit" },
  { url: "https://images.unsplash.com/photo-1431324155629-1a6edd1dec8d?w=500&auto=format&fit=crop&q=60", label: "🥅 Scoring Practice" },
];

export default function TrophyRoom({ player, badges, journal, onAddJournalEntry }: TrophyRoomProps) {
  const [showLogModal, setShowLogModal] = useState(false);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [entryType, setEntryType] = useState<"Milestone" | "Parent Note" | "Drill">("Parent Note");
  const [selectedPhoto, setSelectedPhoto] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !notes.trim()) return;

    const todayStr = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    onAddJournalEntry({
      date: todayStr,
      title: title.trim(),
      notes: notes.trim(),
      type: entryType,
      photoUrl: selectedPhoto || undefined,
    });

    // Reset
    setTitle("");
    setNotes("");
    setEntryType("Parent Note");
    setSelectedPhoto("");
    setShowLogModal(false);
  };

  return (
    <div className="space-y-6 pb-6 w-full">
      {/* Player Stats Bento Block */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-yellow-100 border-2 border-slate-950 rounded-2xl p-3 text-center shadow-[0_4px_0_0_#b45309]">
          <div className="w-8 h-8 rounded-full bg-yellow-400 border border-slate-950 flex items-center justify-center mx-auto text-slate-950 mb-1.5 shadow-sm">
            <Trophy className="w-4 h-4 fill-current" />
          </div>
          <span className="text-slate-600 text-[9px] block uppercase font-black">Badges</span>
          <span className="text-xs font-black text-slate-800">
            {badges.filter((b) => b.unlocked).length}/{badges.length}
          </span>
        </div>

        <div className="bg-emerald-100 border-2 border-slate-950 rounded-2xl p-3 text-center shadow-[0_4px_0_0_#047857]">
          <div className="w-8 h-8 rounded-full bg-emerald-400 border border-slate-950 flex items-center justify-center mx-auto text-slate-950 mb-1.5 shadow-sm">
            <Award className="w-4 h-4" />
          </div>
          <span className="text-slate-600 text-[9px] block uppercase font-black">Drills</span>
          <span className="text-xs font-black text-slate-800">
            {player.totalDrillsCompleted} Saved
          </span>
        </div>

        <div className="bg-blue-100 border-2 border-slate-950 rounded-2xl p-3 text-center shadow-[0_4px_0_0_#1d4ed8]">
          <div className="w-8 h-8 rounded-full bg-blue-400 border border-slate-950 flex items-center justify-center mx-auto text-slate-950 mb-1.5 shadow-sm">
            <Flame className="w-4 h-4" />
          </div>
          <span className="text-slate-600 text-[9px] block uppercase font-black">Time</span>
          <span className="text-xs font-black text-slate-800">
            {player.totalMinutesPlayed} Mins
          </span>
        </div>
      </div>

      {/* Badges Box */}
      <div className="bg-white rounded-3xl border-2 border-slate-950 p-5 shadow-[0_6px_0_0_#94a3b8] space-y-4">
        <h4 className="font-black text-slate-955 text-sm uppercase tracking-tight flex items-center gap-1.5">
          <span>🏅</span> Your Unlocked Skill Badges
        </h4>
        
        <div className="grid grid-cols-2 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-3 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                badge.unlocked
                  ? "bg-amber-100 border-slate-955 shadow-[0_3px_0_0_#b45309]"
                  : "bg-slate-50 border-slate-200 opacity-65 border-dashed"
              }`}
            >
              <div className="flex gap-2 items-center">
                <div className={`p-1.5 rounded-full shrink-0 border ${
                  badge.unlocked ? "bg-yellow-400 border-slate-955 text-slate-950" : "bg-slate-200 text-slate-400"
                }`}>
                  <BadgeIcon iconName={badge.iconName} className="w-4 h-4" />
                </div>
                <h5 className="font-extrabold text-[12px] text-slate-950 truncate leading-none">{badge.title}</h5>
              </div>

              <div className="mt-2 text-left">
                <p className="text-slate-600 text-[9px] font-semibold line-clamp-2 leading-tight">{badge.description}</p>
                {!badge.unlocked && (
                  <span className="text-[8px] uppercase font-bold text-orange-600 mt-1 block">
                    🔒 {badge.requirement}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Keepsake Progress Journal Timeline */}
      <div className="space-y-4">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <h4 className="font-black text-slate-950 uppercase tracking-tight text-sm flex items-center gap-1.5">
            <span>📖</span> Soccer Keepsake Journal
          </h4>
          
          <button
            onClick={() => setShowLogModal(true)}
            className="bg-orange-500 hover:bg-orange-600 border-2 border-slate-950 text-white font-black py-2 px-3 rounded-xl text-xs flex items-center gap-1 transition-all shadow-[0_3px_0_0_#c2410c] active:translate-y-0.5 active:shadow-none"
          >
            <Plus className="w-3.5 h-3.5 stroke-[4px]" /> Log a Milestone
          </button>
        </div>

        {/* Timeline Stack */}
        <div className="relative border-l-2 border-slate-900 pl-4 ml-2.5 space-y-6">
          {journal.map((item) => (
            <div key={item.id} className="relative group">
              {/* Node dot icon */}
              <span className={`absolute -left-[25.5px] top-1 w-4 h-4 rounded-full border-2 border-slate-950 flex items-center justify-center text-[7px] text-white shadow-sm ${
                item.type === "Milestone" 
                  ? "bg-amber-400" 
                  : item.type === "Parent Note" 
                  ? "bg-indigo-500" 
                  : "bg-emerald-500"
              }`}>
                ⚽
              </span>

              <div className="space-y-1">
                <span className="text-slate-500 text-[9px] font-black uppercase tracking-wide block">{item.date}</span>
                <div className="bg-white rounded-2xl border-2 border-slate-950 p-4 shadow-[0_4px_0_0_#94a3b8] hover:translate-y-[-1px] transition-all">
                  <div className="flex justify-between items-start gap-2 mb-1.5 flex-wrap">
                    <h5 className="font-black text-slate-900 text-sm leading-tight uppercase">{item.title}</h5>
                    <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full border-2 border-slate-950 ${
                      item.type === "Milestone" 
                        ? "bg-amber-400 text-slate-950" 
                        : item.type === "Parent Note" 
                        ? "bg-indigo-400 text-white" 
                        : "bg-emerald-400 text-slate-950"
                    }`}>
                      {item.type}
                    </span>
                  </div>
                  
                  <p className="text-slate-600 text-xs font-semibold leading-relaxed whitespace-pre-wrap">{item.notes}</p>
                  
                  {/* Embedded Drill attachment tag */}
                  {item.drillTitle && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 bg-slate-100 border-2 border-slate-900 px-2.5 py-0.5 rounded-md text-[9px] text-slate-700 font-extrabold uppercase font-mono">
                      <span>⚡</span> challenge: {item.drillTitle}
                    </div>
                  )}

                  {/* Attached memory photo */}
                  {item.photoUrl && (
                    <div className="mt-3 rounded-xl overflow-hidden border-2 border-slate-950 shadow-sm">
                      <img 
                        src={item.photoUrl} 
                        alt="Keepsake attachment" 
                        className="w-full max-h-[140px] mt-0 object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {journal.length === 0 && (
            <p className="text-slate-500 text-xs text-center py-6 font-semibold">No memories yet. Log soccer milestones together!</p>
          )}
        </div>
      </div>

      {/* Write a Memory Modal */}
      <AnimatePresence>
        {showLogModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-[32px] border-4 border-slate-950 w-full max-w-sm overflow-hidden shadow-[0_10px_0_0_#000] p-6 space-y-4"
            >
              <div className="flex justify-between items-center border-b-2 border-slate-100 pb-3">
                <h3 className="font-black text-slate-950 text-base uppercase tracking-tight">Write a Progress Memory</h3>
                <button
                  onClick={() => setShowLogModal(false)}
                  className="text-slate-400 hover:text-slate-950 font-black text-sm"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-slate-900 text-left">
                {/* Entry Type */}
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wide text-slate-700 block">Entry Category</span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEntryType("Parent Note")}
                      className={`py-2.5 px-3 rounded-xl text-xs font-black border-2 transition-all ${
                        entryType === "Parent Note"
                          ? "bg-indigo-600 border-slate-950 text-white shadow-[0_3px_0_0_#1e3a8a] -translate-y-0.5"
                          : "bg-slate-50 border-slate-200 text-slate-600"
                      }`}
                    >
                      💬 Parent Note
                    </button>
                    <button
                      type="button"
                      onClick={() => setEntryType("Milestone")}
                      className={`py-2.5 px-3 rounded-xl text-xs font-black border-2 transition-all ${
                        entryType === "Milestone"
                          ? "bg-amber-400 border-slate-950 text-slate-950 shadow-[0_3px_0_0_#b45309] -translate-y-0.5"
                          : "bg-slate-50 border-slate-200 text-slate-600"
                      }`}
                    >
                      🏆 Milestone
                    </button>
                  </div>
                </div>

                {/* Title */}
                <div className="space-y-1">
                  <label htmlFor="milestone-title" className="text-[10px] font-black uppercase tracking-wide text-slate-700 block">Memory Title</label>
                  <input
                    id="milestone-title"
                    type="text"
                    required
                    placeholder="e.g. Mastered 10 backyard passes!"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-950 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:shadow-[0_3px_0_0_#000] font-bold text-slate-850"
                  />
                </div>

                {/* Notes */}
                <div className="space-y-1">
                  <label htmlFor="milestone-notes" className="text-[10px] font-black uppercase tracking-wide text-slate-700 block">Encouragement Notes</label>
                  <textarea
                    id="milestone-notes"
                    required
                    rows={3}
                    placeholder="Parent comment (e.g. Cleared of tackles, solid control!)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-950 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:shadow-[0_3px_0_0_#000] font-bold text-slate-850 resize-none"
                  ></textarea>
                </div>

                {/* Keepsake Photo Selection */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wide text-slate-700 block flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5" /> Practice Photo Preset
                  </span>
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {PHOTO_PRESETS.map((p) => {
                      const isSelected = selectedPhoto === p.url;
                      return (
                        <button
                          key={p.url}
                          type="button"
                          onClick={() => setSelectedPhoto(isSelected ? "" : p.url)}
                          className={`flex-none w-[90px] text-left p-1 rounded-lg border-2 transition-all ${
                            isSelected ? "border-slate-950 bg-slate-50 shadow-[0_2px_0_0_#000]" : "border-slate-200"
                          }`}
                        >
                          <img src={p.url} alt={p.label} className="w-full h-10 object-cover rounded" referrerPolicy="no-referrer" />
                          <span className="text-[8px] text-slate-650 truncate block mt-1 px-0.5 font-bold">{p.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowLogModal(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 border-2 border-slate-950 text-slate-800 py-2.5 rounded-xl text-xs font-black transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-orange-500 hover:bg-orange-600 border-2 border-slate-950 text-white py-2.5 rounded-xl text-xs font-black shadow-[0_3px_0_0_#c2410c] transition-all active:translate-y-0.5 active:shadow-none"
                  >
                    Save Memory 💚
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
