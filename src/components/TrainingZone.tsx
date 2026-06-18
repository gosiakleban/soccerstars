import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Play, CheckCircle2, ChevronRight, Award, Flame, Calendar, Trophy, AlertTriangle } from "lucide-react";
import { Drill, PlayerProfile } from "../types";

interface TrainingZoneProps {
  drills: Drill[];
  player: PlayerProfile;
  onCompleteDrill: (drill: Drill) => void;
}

export default function TrainingZone({ drills, player, onCompleteDrill }: TrainingZoneProps) {
  const [selectedDrill, setSelectedDrill] = useState<Drill | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "Beginner" | "Intermediate" | "Pro">("all");
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationPercent, setSimulationPercent] = useState(0);

  // Filter drills by difficulty
  const filteredDrills = drills.filter((drill) => {
    if (activeTab === "all") return true;
    return drill.difficulty === activeTab;
  });

  // Start the backyard simulation when drill details are open
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setSimulationPercent((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1.5;
        });
      }, 50);
    } else {
      setSimulationPercent(0);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const handleStartPractice = () => {
    setIsSimulating(true);
    setSimulationPercent(0);
  };

  const handleFinishPractice = () => {
    if (selectedDrill) {
      onCompleteDrill(selectedDrill);
      setIsSimulating(false);
      setSimulationPercent(0);
      setSelectedDrill(null); // Close detail
    }
  };

  return (
    <div className="space-y-6">
      {/* Motivational welcome card - Vibrant Palette custom bold design style */}
      <div className="bg-white rounded-3xl border-2 border-slate-950 p-5 text-slate-950 shadow-[0_8px_0_0_#1e293b] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 select-none pointer-events-none">
          <span className="text-9xl">⚽</span>
        </div>
        
        <div className="relative z-10 space-y-3">
          <div className="flex justify-between items-start">
            <span className="bg-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider border-2 border-slate-950 shadow-[0_2px_0_0_#000]">
              🏟️ Goal Progress
            </span>
            <span className="text-xl">🔥 7-Day Streak</span>
          </div>

          <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 pt-1">
            Let's grind, <span className="text-orange-500">{player.name}</span>! Ready?
          </h2>
          <p className="text-slate-600 text-[11px] leading-relaxed font-semibold">
            Practice at home with simple drills, log parent oversight, and unlock brand-new badges!
          </p>
          <div className="flex gap-3 pt-1">
            <div className="bg-blue-500 text-white rounded-2xl p-3 flex-1 text-center border-2 border-slate-950 shadow-[0_4px_0_0_#0284c7]">
              <span className="text-lg font-black block text-yellow-300">{player.totalDrillsCompleted}</span>
              <span className="text-[10px] text-white uppercase tracking-wider font-extrabold">Drills Done</span>
            </div>
            <div className="bg-yellow-400 text-slate-950 rounded-2xl p-3 flex-1 text-center border-2 border-slate-950 shadow-[0_4px_0_0_#b45309]">
              <span className="text-lg font-black block">{player.totalMinutesPlayed}m</span>
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-800">Practice Time</span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Pill Nav */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(["all", "Beginner", "Intermediate", "Pro"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4.5 py-2 rounded-full text-xs font-black uppercase tracking-wider whitespace-nowrap border-2 border-slate-950 transition-all ${
              activeTab === tab
                ? "bg-slate-900 text-white shadow-[0_3px_0_0_#000] -translate-y-0.5"
                : "bg-white hover:bg-slate-100 text-slate-700 shadow-none hover:translate-y-0"
            }`}
          >
            {tab === "all" ? "⚽ All Drills" : tab}
          </button>
        ))}
      </div>

      {/* Challenge Cards List */}
      <div className="space-y-4">
        <h3 className="font-black text-slate-900 uppercase tracking-tight text-base flex items-center gap-2">
          <span>🎯</span> Practice Challenges
        </h3>
        
        <div className="grid gap-4">
          {filteredDrills.map((drill) => (
            <motion.div
              layoutId={`drill-card-${drill.id}`}
              onClick={() => {
                setSelectedDrill(drill);
                setIsSimulating(false);
                setSimulationPercent(0);
              }}
              key={drill.id}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-3xl p-5 border-2 border-slate-950 shadow-[0_6px_0_0_#000] hover:translate-y-[-2px] hover:shadow-[0_8px_0_0_#000] transition-all cursor-pointer flex justify-between items-center group"
            >
              <div className="flex-1 min-w-0 pr-3">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span
                    className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full border-2 border-slate-950 ${
                      drill.difficulty === "Beginner"
                        ? "bg-emerald-400 text-slate-950"
                        : drill.difficulty === "Intermediate"
                        ? "bg-yellow-400 text-slate-950"
                        : "bg-orange-500 text-white"
                    }`}
                  >
                    {drill.difficulty}
                  </span>
                  <span className="text-[9px] bg-slate-900 text-white font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                    ⏱️ {drill.duration}
                  </span>
                </div>
                <h4 className="font-black text-slate-900 text-base leading-tight group-hover:text-orange-500 transition-colors">
                  {drill.title}
                </h4>
                <p className="text-slate-500 text-xs mt-1 line-clamp-1 font-semibold">
                  {drill.description}
                </p>
                
                <div className="flex items-center gap-1 mt-2.5 text-blue-600 text-xs font-black uppercase tracking-wider">
                  <span>⚡</span> +{drill.xpAwarded} XP AWARD
                </div>
              </div>
              
              <div className="bg-orange-500 text-white p-3 rounded-full border-2 border-slate-950 shadow-[0_3px_0_0_#000] group-hover:bg-orange-600 transition-all flex items-center justify-center shrink-0">
                <Play className="w-5 h-5 fill-current" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Drill Detail Full Screen modal */}
      <AnimatePresence>
        {selectedDrill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              layoutId={`drill-card-${selectedDrill.id}`}
              className="bg-white rounded-[40px] border-4 border-slate-950 shadow-[0_12px_0_0_#000] w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header block with interactive pitch visuals */}
              <div className="bg-emerald-400 border-b-4 border-slate-950 p-6 text-slate-950 relative">
                <button
                  onClick={() => setSelectedDrill(null)}
                  className="absolute right-4 top-4 bg-white hover:bg-slate-100 rounded-full p-1.5 text-slate-950 border-2 border-slate-950 shadow-[0_2px_0_0_#000] font-black transition-all"
                >
                  <span className="font-extrabold text-xs block px-1">✕</span>
                </button>
                
                <span className="bg-slate-950 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  {selectedDrill.category} Challenge
                </span>
                
                <h3 className="text-2xl font-black uppercase tracking-tight mt-3 pr-6 leading-tight">
                  {selectedDrill.title}
                </h3>
                
                <div className="flex gap-3.5 mt-3 text-xs font-black uppercase text-slate-900">
                  <span className="bg-white/50 px-2.5 py-0.5 rounded-full border border-slate-900">⏱️ {selectedDrill.duration}</span>
                  <span className="bg-white/50 px-2.5 py-0.5 rounded-full border border-slate-900">🏆 {selectedDrill.difficulty}</span>
                  <span className="bg-yellow-400 text-slate-950 px-2.5 py-0.5 rounded-full border-2 border-slate-900">✨ {selectedDrill.xpAwarded} XP</span>
                </div>
              </div>

              {/* Scrollable details */}
              <div className="p-6 space-y-4 overflow-y-auto flex-1">
                {/* Simulated Instructional Video/Animation */}
                <div className="bg-slate-950 border-4 border-slate-950 rounded-2xl relative overflow-hidden aspect-video flex flex-col items-center justify-center shadow-md">
                  {isSimulating ? (
                    <div className="absolute inset-0 flex flex-col justify-between p-4 bg-slate-900">
                      {/* Top status */}
                      <div className="flex justify-between items-center">
                        <span className="bg-red-500 text-white text-[10px] uppercase font-black py-0.5 px-3.5 rounded-full flex items-center gap-1.5 animate-pulse border border-slate-950">
                          <span className="w-1.5 h-1.5 bg-white rounded-full"></span> Active Practice
                        </span>
                        <span className="text-white text-xs font-black font-mono">
                          {Math.round(simulationPercent)}% Done
                        </span>
                      </div>

                      {/* Playing animation loop */}
                      <div className="flex-1 flex items-center justify-center relative">
                        <motion.div
                          animate={{ 
                            y: [0, -35, 0],
                            scale: [1, 1.25, 1],
                            rotate: [0, 180, 360]
                          }}
                          transition={{ 
                            repeat: Infinity,
                            duration: 1.2,
                            ease: "easeOut"
                          }}
                          className="text-5xl select-none"
                        >
                          ⚽
                        </motion.div>
                        {selectedDrill.id === "drill-2" && (
                          <div className="absolute bottom-2 flex gap-4 text-orange-500 text-lg">
                            <span>▲</span><span>▲</span><span>▲</span><span>▲</span>
                          </div>
                        )}
                        {selectedDrill.id === "drill-3" && (
                          <div className="absolute right-2 top-0 bottom-0 w-2 bg-slate-400 rounded"></div>
                        )}
                      </div>

                      {/* Workout dynamic loading bar */}
                      <div className="w-full bg-slate-800 rounded-full h-3 border border-slate-900">
                        <div 
                          className="bg-emerald-400 h-full rounded-full transition-all duration-75"
                          style={{ width: `${simulationPercent}%` }}
                        ></div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-4">
                      {/* Interactive CSS simulated loop preview representation */}
                      <div className="relative w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                        <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping"></div>
                        <div className="w-12 h-12 bg-emerald-400 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-md">
                          <Play className="w-6 h-6 text-slate-950 fill-current translate-x-0.5" />
                        </div>
                      </div>
                      <p className="text-slate-200 font-extrabold text-xs uppercase tracking-wide">Interactive Simulator</p>
                      <p className="text-slate-400 text-[10px] mt-1 max-w-[200px] mx-auto font-medium">
                        Fun interactive backyard guide with XP multiplier!
                      </p>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <h4 className="font-black text-slate-900 text-xs uppercase tracking-wider">
                    How To Practice
                  </h4>
                  <p className="text-slate-600 text-xs leading-relaxed font-semibold">
                    {selectedDrill.description}
                  </p>
                </div>

                {/* Equipment Checkbox */}
                <div className="bg-slate-50 rounded-2xl p-4 border-2 border-slate-950 shadow-[0_4px_0_0_#000]">
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    🎒 Required Equipment
                  </h4>
                  <ul className="space-y-2">
                    {selectedDrill.equipment.map((item, id) => (
                      <li key={id} className="text-slate-700 text-xs flex items-center gap-2 font-bold">
                        <div className="w-2.5 h-2.5 bg-orange-500 rounded-full border border-slate-950"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 border-t-2 border-slate-100 bg-slate-50 flex flex-col gap-3">
                {!isSimulating ? (
                  <button
                    onClick={handleStartPractice}
                    className="w-full bg-orange-500 hover:bg-orange-600 active:translate-y-1 active:shadow-none text-white font-black py-4 rounded-3xl text-center shadow-[0_6px_0_0_#9a3412] border-2 border-slate-950 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
                  >
                    <span>⚡</span> Start Practice Loop (Simulate)
                  </button>
                ) : (
                  <button
                    onClick={handleFinishPractice}
                    disabled={simulationPercent < 100}
                    className={`w-full font-black py-4 rounded-3xl text-center border-2 border-slate-950 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider ${
                      simulationPercent >= 100
                        ? "bg-yellow-400 text-slate-950 hover:bg-yellow-500 shadow-[0_6px_0_0_#b45309] active:translate-y-1 active:shadow-none pointer-events-auto"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none border-dashed"
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5 text-slate-950" />
                    {simulationPercent >= 100 ? "Challenge Complete! 🥳" : "Keep Training... ⚽"}
                  </button>
                )}
                
                <button
                  onClick={() => setSelectedDrill(null)}
                  className="w-full bg-white hover:bg-slate-100 border-2 border-slate-950 text-slate-900 font-extrabold py-2.5 rounded-2xl text-xs text-center transition-all shadow-[0_3px_0_0_#e2e8f0]"
                >
                  Close & Keep Exploring
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
