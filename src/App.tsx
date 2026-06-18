import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  Award, 
  Flame, 
  Sparkles, 
  Calendar, 
  CheckCircle, 
  ChevronRight, 
  PhoneCall, 
  ShieldCheck, 
  TrendingUp, 
  Plus, 
  RefreshCw,
  Zap,
  Info
} from "lucide-react";
import { 
  INITIAL_PLAYER_PROFILE, 
  DRILLS, 
  EVENTS, 
  BADGES, 
  PAST_JOURNAL_ENTRIES 
} from "./data";
import { PlayerProfile, Drill, TeamEvent, Badge, JournalEntry } from "./types";
import TrainingZone from "./components/TrainingZone";
import TeamHub from "./components/TeamHub";
import TrophyRoom from "./components/TrophyRoom";

export default function App() {
  // --- Persistent Local State ---
  const [player, setPlayer] = useState<PlayerProfile>(() => {
    const saved = localStorage.getItem("soccerstars_player");
    return saved ? JSON.parse(saved) : INITIAL_PLAYER_PROFILE;
  });

  const [drills] = useState<Drill[]>(DRILLS);

  const [events, setEvents] = useState<TeamEvent[]>(() => {
    const saved = localStorage.getItem("soccerstars_events");
    return saved ? JSON.parse(saved) : EVENTS;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem("soccerstars_badges");
    return saved ? JSON.parse(saved) : BADGES;
  });

  const [journal, setJournal] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem("soccerstars_journal");
    return saved ? JSON.parse(saved) : PAST_JOURNAL_ENTRIES;
  });

  // Navigation: "training", "logistics", "trophies"
  const [activeTab, setActiveTab] = useState<"training" | "logistics" | "trophies">("training");

  // UX Alerts / Confetti system state
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiMessage, setConfettiMessage] = useState("");
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpInfo, setLevelUpInfo] = useState({ oldLevel: 1, newLevel: 2 });

  // Sync state modifications directly to localStorage
  useEffect(() => {
    localStorage.setItem("soccerstars_player", JSON.stringify(player));
  }, [player]);

  useEffect(() => {
    localStorage.setItem("soccerstars_events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("soccerstars_badges", JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem("soccerstars_journal", JSON.stringify(journal));
  }, [journal]);

  // --- Reset PoC Demo States helper ---
  const handleResetDemo = () => {
    localStorage.clear();
    setPlayer(INITIAL_PLAYER_PROFILE);
    setEvents(EVENTS);
    setBadges(BADGES);
    setJournal(PAST_JOURNAL_ENTRIES);
    setActiveTab("training");
    setShowConfetti(false);
    setShowLevelUp(false);
  };

  // --- Drills Leveling and Experience Engine ---
  const handleCompleteDrill = (drill: Drill) => {
    const xpAdded = drill.xpAwarded;
    let newXp = player.xp + xpAdded;
    let currentLevel = player.level;
    let didLevelUp = false;
    const oldLevel = currentLevel;

    // Check if player has leveled up
    if (newXp >= player.xpToNextLevel) {
      newXp = newXp - player.xpToNextLevel;
      currentLevel += 1;
      didLevelUp = true;
    }

    // Update Player profile state values
    setPlayer((prev) => ({
      ...prev,
      level: currentLevel,
      xp: newXp,
      totalDrillsCompleted: prev.totalDrillsCompleted + 1,
      totalMinutesPlayed: prev.totalMinutesPlayed + parseInt(drill.duration) || 10,
    }));

    // Generate unique feedback message based on challenge titles
    setConfettiMessage(`+${xpAdded} XP Earned! Completed "${drill.title}" ⚽🎖️`);
    setShowConfetti(true);

    // Trigger level up modal celebration if applicable
    if (didLevelUp) {
      setLevelUpInfo({ oldLevel, newLevel: currentLevel });
      setTimeout(() => {
        setShowLevelUp(true);
      }, 700);
    }

    // Automatically append default completion entry into progress timeline
    const todayStr = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const newEntry: JournalEntry = {
      id: `drill-complete-${Date.now()}`,
      date: todayStr,
      title: `Completed '${drill.title}' Challenge`,
      notes: `Great hustle today! Earned +${xpAdded} XP towards leveling up. Physical equipment mastered!`,
      type: "Drill",
      drillTitle: drill.title,
    };

    setJournal((prev) => [newEntry, ...prev]);

    // Check Badge locks for "Dribbling Wizard" when completing Slalom drill
    if (drill.id === "drill-2") {
      unlockBadge("badge-1");
    }

    // Dismiss light confetti flash on a timer
    setTimeout(() => {
      setShowConfetti(false);
    }, 4500);
  };

  // --- Badge Unlocker helper ---
  const unlockBadge = (badgeId: string) => {
    setBadges((prev) => 
      prev.map((b) => {
        if (b.id === badgeId && !b.unlocked) {
          // Trigger micro spark celebration when badge unlocks!
          setConfettiMessage(`🎉 Outbound Skill Unlocked: [${b.title}] badge earned!`);
          setShowConfetti(true);
          return { ...b, unlocked: true };
        }
        return b;
      })
    );
  };

  // --- Gear packing and checklist synchronizations ---
  const handleToggleGearItem = (eventId: string, itemId: string) => {
    setEvents((prev) => 
      prev.map((e) => {
        if (e.id === eventId) {
          const updatedChecklist = e.checklist.map((c) => 
            c.id === itemId ? { ...c, packed: !c.packed } : c
          );
          
          // Compute new packed percentage progress
          const allPacked = updatedChecklist.every((c) => c.packed);
          
          // Trigger the 'Water Boy/Girl' and 'Logistics Hero' badges
          if (allPacked && e.type === "Match") {
            setTimeout(() => {
              unlockBadge("badge-2");
            }, 600);
          }

          return { ...e, checklist: updatedChecklist };
        }
        return e;
      })
    );
  };

  const handleAddGearItem = (eventId: string, itemName: string) => {
    const newItem = {
      id: `custom-${Date.now()}`,
      item: itemName,
      packed: false,
    };

    setEvents((prev) => 
      prev.map((e) => {
        if (e.id === eventId) {
          return {
            ...e,
            checklist: [...e.checklist, newItem],
          };
        }
        return e;
      })
    );
  };

  const handleDeleteGearItem = (eventId: string, itemId: string) => {
    setEvents((prev) => 
      prev.map((e) => {
        if (e.id === eventId) {
          return {
            ...e,
            checklist: e.checklist.filter((item) => item.id !== itemId),
          };
        }
        return e;
      })
    );
  };

  // --- Custom Keepsake Journal additions ---
  const handleAddJournalEntry = (newEntry: Omit<JournalEntry, "id">) => {
    const created: JournalEntry = {
      ...newEntry,
      id: `journal-custom-${Date.now()}`,
    };

    setJournal((prev) => [created, ...prev]);

    // Give some small encouragement XP for logging!
    setPlayer((prev) => {
      let finalXp = prev.xp + 15;
      let finalLevel = prev.level;
      let didLevelUp = false;

      if (finalXp >= prev.xpToNextLevel) {
        finalXp -= prev.xpToNextLevel;
        finalLevel += 1;
        didLevelUp = true;
      }

      if (didLevelUp) {
        setLevelUpInfo({ oldLevel: prev.level, newLevel: finalLevel });
        setTimeout(() => setShowLevelUp(true), 700);
      }

      return {
        ...prev,
        xp: finalXp,
        level: finalLevel,
      };
    });

    setConfettiMessage("📸 Memory Saved to Progress Timeline! +15 XP Memory Bonus!");
    setShowConfetti(true);

    // Dynamic lock verification for Keepsake trophy
    unlockBadge("badge-4");

    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  // Calculate percentage XP
  const xpPercentage = Math.round((player.xp / player.xpToNextLevel) * 100);

  return (
    <div className="min-h-screen bg-emerald-50 py-6 px-4 md:py-12 md:px-8 font-sans antialiased text-slate-800 flex flex-col md:flex-row items-center justify-center gap-8 max-w-7xl mx-auto">
      {/* 
        ========================================================================
        LEFT PANEL: Interactive PRD Ecosystem Info Panel and PoC Controller
        ========================================================================
      */}
      <div className="w-full md:w-[420px] max-w-md shrink-0 space-y-5 flex flex-col">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-4xl animate-bounce">⚽</span>
            <span className="text-3xl font-black tracking-tight text-emerald-950 uppercase">SoccerStars</span>
          </div>
          <p className="text-emerald-700 text-xs uppercase tracking-widest font-black">PoC Companion Space</p>
        </div>

        <div className="bg-white rounded-3xl border-2 border-emerald-200 p-5 shadow-[0_8px_0_0_#d1fae5] space-y-4">
          <h2 className="font-black text-emerald-900 text-base uppercase tracking-tight flex items-center gap-2">
            <Info className="w-5 h-5 text-emerald-600" />
            Validate User Flows Here:
          </h2>

          <div className="space-y-3.5 text-xs text-slate-600 leading-normal">
            {/* Kid Flow guide */}
            <div className="bg-orange-50 border-2 border-orange-100 p-3.5 rounded-2xl space-y-1">
              <span className="bg-orange-500 text-white text-[10px] font-black uppercase py-0.5 px-2 rounded-lg">
                Flow 1: Kid Training Zone
              </span>
              <p className="text-slate-800 font-extrabold mt-1.5">Practice & Complete Daily Drills</p>
              <p className="text-[11px] text-slate-600">
                1. Tap <strong>Training Zone</strong> inside the mobile frame.<br />
                2. Select a challenge card (e.g., <strong>Cone Slalom Challenge</strong>).<br />
                3. Press <strong>Start Practice Loop</strong> to initiate.<br />
                4. Tap <strong>Challenge Complete</strong> to earn real XP!
              </p>
            </div>

            {/* Parent Flow guide */}
            <div className="bg-blue-50 border-2 border-blue-100 p-3.5 rounded-2xl space-y-1">
              <span className="bg-blue-600 text-white text-[10px] font-black uppercase py-0.5 px-2 rounded-lg">
                Flow 2: Parent Logistics
              </span>
              <p className="text-slate-800 font-extrabold mt-1.5">Pack Gear & Open Interactive Map</p>
              <p className="text-[11px] text-slate-600">
                1. Switch to <strong>Team Hub</strong> inside bottom nav.<br />
                2. Tap the map launcher button to test direct routes.<br />
                3. Pack items! Checkboxes strike-through and count progress. Custom gear can be added/removed.
              </p>
            </div>

            {/* Co-Viewing Flow guide */}
            <div className="bg-emerald-50 border-2 border-emerald-100 p-3.5 rounded-2xl space-y-1">
              <span className="bg-emerald-500 text-white text-[10px] font-black uppercase py-0.5 px-2 rounded-lg">
                Flow 3: Keepsake Journal
              </span>
              <p className="text-slate-800 font-extrabold mt-1.5">Sit Together & Log Progress Memories</p>
              <p className="text-[11px] text-slate-600">
                1. View the <strong>Trophy Room</strong> timeline.<br />
                2. See unlocked badges. Click <strong>Log a Milestone</strong>.<br />
                3. Add a photo preset, insert parent notes, and watch it update live!
              </p>
            </div>
          </div>
        </div>

        {/* Demo Fast-forward controls */}
        <div className="bg-slate-900 rounded-3xl p-5 text-white space-y-4 shadow-[0_8px_0_0_#0f172a] border-2 border-slate-800">
          <div className="flex justify-between items-center">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-400">Sandbox Fast-Forward Controls</h4>
            <button 
              onClick={handleResetDemo}
              className="text-xs bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg transition-colors text-slate-300 hover:text-white flex items-center gap-1 font-mono font-bold border border-slate-700"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <button
              onClick={() => {
                setPlayer(prev => {
                  let nxp = prev.xp + 40;
                  let lvl = prev.level;
                  let dlv = false;
                  if (nxp >= prev.xpToNextLevel) {
                    nxp -= prev.xpToNextLevel;
                    lvl += 1;
                    dlv = true;
                  }
                  if (dlv) {
                    setLevelUpInfo({ oldLevel: prev.level, newLevel: lvl });
                    setTimeout(() => setShowLevelUp(true), 100);
                  }
                  return { ...prev, xp: nxp, level: lvl };
                });
                setConfettiMessage("+40 XP Sandbox Cheat Awarded! 📈");
                setShowConfetti(true);
                setTimeout(() => setShowConfetti(false), 2000);
              }}
              className="bg-white/10 hover:bg-white/15 py-2.5 px-3 rounded-xl font-bold text-center border border-white/5 active:scale-95 transition-all text-[11px] text-white"
            >
              ⚡ Gain +40 XP
            </button>
            <button
              onClick={() => unlockBadge("badge-3")}
              className="bg-white/10 hover:bg-white/15 py-2.5 px-3 rounded-xl font-bold text-center border border-white/5 active:scale-95 transition-all text-[11px] text-white"
            >
              🎖️ Unlock 7-Day Badge
            </button>
          </div>
        </div>
      </div>

      {/* 
        ========================================================================
        RIGHT PANEL: Smartphone Emulator Layout framing
        ========================================================================
      */}
      <div className="relative bg-slate-950 w-full max-w-[420px] aspect-[9/18.5] min-h-[820px] rounded-[52px] border-[12px] border-slate-900 shadow-2xl overflow-hidden flex flex-col ring-4 ring-emerald-200/60 transition-all">
        
        {/* Dynamic Speaker grill notch */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-32 h-5 bg-black rounded-full z-40 flex items-center justify-center">
          <div className="w-10 h-1.5 bg-slate-800 rounded-full"></div>
        </div>

        {/* 
          ========================================================================
          EMULATOR DEVICE SCREEN
          ========================================================================
        */}
        <div className="bg-emerald-50/50 w-full h-full flex flex-col overflow-hidden relative pt-6">
          
          {/* Global Header component - Display avatar, current Level, name, dynamic XP progress bar */}
          <div className="bg-white border-b-2 border-emerald-100 px-5 pt-3.5 pb-3.5 shrink-0 shadow-[0_6px_0_0_#e6fbf1] z-20">
            <div className="flex justify-between items-center">
              
              {/* Profile card left side */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-orange-400 border-2 border-slate-800 shadow-md flex items-center justify-center text-3xl overflow-hidden select-none">
                    {player.avatar}
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-slate-950 font-black px-2 py-0.5 rounded-full border-2 border-slate-950 text-[10px] shadow-sm">
                    LVL {player.level}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-black text-slate-800 text-sm tracking-tight uppercase">{player.name} Miller</span>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                    🏅 SoccerStars Pro
                  </span>
                </div>
              </div>

              {/* Status block right */}
              <div className="text-right">
                <span className="text-emerald-700 text-[10px] block uppercase font-bold tracking-widest">7 Days</span>
                <span className="bg-blue-500 text-white text-[10px] font-black tracking-wide uppercase px-2.5 py-1 rounded-xl shadow-xs border border-blue-600 block">
                  🔥 STREAK
                </span>
              </div>
            </div>

            {/* Dynamic XP Progress filling visual slider */}
            <div className="mt-4 space-y-1">
              <div className="flex justify-between text-[9px] font-black text-emerald-800 tracking-wide">
                <span className="uppercase">⚽ XP PROGRESS BAR</span>
                <span>{player.xp} / {player.xpToNextLevel} XP ({xpPercentage}%)</span>
              </div>
              <div className="w-full h-5 bg-emerald-100 rounded-full overflow-hidden border-2 border-emerald-200 p-[1px]">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPercentage}%` }}
                  transition={{ type: "spring", stiffness: 60, damping: 15 }}
                  className="bg-gradient-to-r from-emerald-400 to-emerald-500 h-full rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]"
                ></motion.div>
              </div>
            </div>
          </div>

          {/* 
            ========================================================================
            ACTIVE TAB CONTAINER SCREEN (Scrollable viewports)
            ========================================================================
          */}
          <div className="flex-1 overflow-y-auto px-5 py-5 scrollbar-thin">
            <AnimatePresence mode="wait">
              {activeTab === "training" && (
                <motion.div
                  key="training"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                >
                  <TrainingZone 
                    drills={drills} 
                    player={player} 
                    onCompleteDrill={handleCompleteDrill} 
                  />
                </motion.div>
              )}

              {activeTab === "logistics" && (
                <motion.div
                  key="logistics"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                >
                  <TeamHub 
                    events={events} 
                    onToggleGearItem={handleToggleGearItem}
                    onAddGearItem={handleAddGearItem}
                    onDeleteGearItem={handleDeleteGearItem}
                  />
                </motion.div>
              )}

              {activeTab === "trophies" && (
                <motion.div
                  key="trophies"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                >
                  <TrophyRoom 
                    player={player} 
                    badges={badges} 
                    journal={journal} 
                    onAddJournalEntry={handleAddJournalEntry}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 
            ========================================================================
            PERSISTENT BOTTOM NAVIGATION BAR
            ========================================================================
          */}
          <div className="bg-white border-t-2 border-slate-100 p-3 flex justify-around items-center shrink-0 z-30 shadow-[0_-5px_15px_rgba(0,0,0,0.03)]">
            <button
              onClick={() => setActiveTab("training")}
              className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
                activeTab === "training" 
                  ? "text-emerald-700 bg-emerald-50 font-black border-2 border-emerald-400 shadow-[0_3px_0_0_#a7f3d0] scale-[1.04]" 
                  : "text-slate-400 hover:text-slate-600 font-bold"
              }`}
            >
              <span className="text-xl">🏃</span>
              <span className="text-[10px] tracking-tighter uppercase font-black">Training</span>
            </button>

            <button
              onClick={() => setActiveTab("logistics")}
              className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
                activeTab === "logistics" 
                  ? "text-indigo-700 bg-indigo-50 font-black border-2 border-indigo-200 shadow-[0_3px_0_0_#c7d2fe] scale-[1.04]" 
                  : "text-slate-400 hover:text-slate-600 font-bold"
              }`}
            >
              <span className="text-xl">📋</span>
              <span className="text-[10px] tracking-tighter uppercase font-black">Team Hub</span>
            </button>

            <button
              onClick={() => setActiveTab("trophies")}
              className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
                activeTab === "trophies" 
                  ? "text-amber-700 bg-amber-50 font-black border-2 border-amber-200 shadow-[0_3px_0_0_#fde68a] scale-[1.04]" 
                  : "text-slate-400 hover:text-slate-600 font-bold"
              }`}
            >
              <span className="text-xl">🏆</span>
              <span className="text-[10px] tracking-tighter uppercase font-black">Trophies</span>
            </button>
          </div>
        </div>

        {/* 
          ========================================================================
          INTERACTIVE CONFETTI & LEVEL UP CELEBRATIONS
          ========================================================================
        */}

        {/* Confetti alert overlay */}
        <AnimatePresence>
          {showConfetti && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-22 left-4 right-4 bg-orange-500 border-2 border-slate-900 text-white p-4 rounded-3xl shadow-[0_6px_0_0_#000] z-50 flex items-center gap-3"
            >
              <div className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center text-lg shrink-0">
                🎉
              </div>
              <div className="flex-1">
                <span className="font-extrabold text-[10px] uppercase block tracking-wider text-orange-100">Milestone Unlocked!</span>
                <span className="text-xs font-black leading-tight block">{confettiMessage}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Level Up celebratory screen modal overlay */}
        <AnimatePresence>
          {showLevelUp && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-50 overflow-hidden"
            >
              {/* Rotating soccer glow background */}
              <div className="absolute w-[240px] h-[240px] rounded-full bg-emerald-500/10 blur-3xl z-0 animate-pulse"></div>

              <div className="relative z-10 space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.25, 1] }}
                  transition={{ duration: 0.6 }}
                  className="text-7xl animate-bounce"
                >
                  ⚽👑💪
                </motion.div>

                <div className="space-y-1.5">
                  <span className="bg-yellow-400 text-slate-950 text-[10px] font-black uppercase tracking-widest py-1 px-4 rounded-full border-2 border-slate-950 shadow-[0_3px_0_0_#000]">
                    LEVEL UP CELEBRATION!
                  </span>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight pt-2">
                    LION LEO IS LVL {levelUpInfo.newLevel}!
                  </h3>
                  <p className="text-slate-400 text-xs max-w-xs mx-auto font-medium">
                    Outstanding effort in the backyard! Parent and Coach notes praise your fantastic focus.
                  </p>
                </div>

                {/* Level indicators and milestone gift */}
                <div className="flex items-center justify-center gap-4 bg-white/5 border-2 border-slate-800 rounded-3xl p-4 max-w-xs mx-auto shadow-[0_5px_0_0_#000]">
                  <div className="text-slate-400 text-xs font-mono">
                    <span>LVL</span>
                    <span className="text-xl font-bold block text-slate-300">{levelUpInfo.oldLevel}</span>
                  </div>
                  <div className="text-emerald-400 text-lg">➔</div>
                  <div className="text-white text-xs font-mono">
                    <span>LVL</span>
                    <span className="text-2xl font-black text-yellow-300 block">{levelUpInfo.newLevel}</span>
                  </div>
                </div>

                {/* Simulated Coach comment */}
                <p className="text-[11px] text-emerald-300 italic max-w-[240px] mx-auto font-semibold">
                  "Keep this fantastic rhythm going. Your ball control has leveled-up masterfully! ⚽"
                </p>

                <button
                  onClick={() => setShowLevelUp(false)}
                  className="w-full max-w-[200px] bg-orange-500 hover:bg-orange-600 border-2 border-slate-950 text-white font-black py-3 px-4 rounded-2xl text-xs uppercase tracking-wide shadow-[0_4px_0_0_#c2410c] active:translate-y-1 active:shadow-none transition-all text-center mx-auto block"
                >
                  Awesome! Keep Training
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
