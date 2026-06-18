import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, MapPin, CheckSquare, Square, Check, Plus, Trash2, ArrowUpRight } from "lucide-react";
import { TeamEvent } from "../types";

interface TeamHubProps {
  events: TeamEvent[];
  onToggleGearItem: (eventId: string, itemId: string) => void;
  onAddGearItem: (eventId: string, itemName: string) => void;
  onDeleteGearItem: (eventId: string, itemId: string) => void;
}

export default function TeamHub({ 
  events, 
  onToggleGearItem, 
  onAddGearItem, 
  onDeleteGearItem 
}: TeamHubProps) {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(events[0]?.id || null);
  const [newItemName, setNewItemName] = useState<string>("");

  const activeEvent = events.find((e) => e.id === selectedEventId) || events[0];

  const handleAddItemSubmit = (e: React.FormEvent, eventId: string) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    onAddGearItem(eventId, newItemName.trim());
    setNewItemName("");
  };

  const calculatePackingProgress = (event: TeamEvent) => {
    if (!event.checklist.length) return 0;
    const packedCount = event.checklist.filter((item) => item.packed).length;
    return Math.round((packedCount / event.checklist.length) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Tab intro tagline */}
      <div className="bg-white border-2 border-slate-950 rounded-2xl p-4 flex gap-3 items-center shadow-[0_4px_0_0_#1e293b]">
        <span className="text-3xl">📋</span>
        <div>
          <h4 className="font-black text-slate-950 text-xs uppercase tracking-wider">Parent & Kid Packing Logistics</h4>
          <p className="text-slate-600 text-[11px] mt-0.5 font-semibold">
            Pack your sports gear together, get directions, and make game-day stress-free!
          </p>
        </div>
      </div>

      {/* Events Quick selector */}
      <div className="space-y-3">
        <h4 className="font-black text-slate-950 uppercase tracking-tight text-sm flex items-center gap-1.5">
          <span>📅</span> Match Day & Practice Schedule
        </h4>
        
        <div className="grid gap-3">
          {events.map((evt, idx) => {
            const isSelected = evt.id === selectedEventId;
            const progress = calculatePackingProgress(evt);
            const isReady = progress === 100;

            return (
              <button
                key={evt.id}
                onClick={() => setSelectedEventId(evt.id)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all relative overflow-hidden ${
                  isSelected 
                    ? "bg-white border-slate-950 shadow-[0_5px_0_0_#4f46e5] -translate-y-0.5" 
                    : "bg-white border-slate-200 hover:border-slate-400"
                }`}
              >
                {/* Next Up label */}
                {idx === 0 && (
                  <span className="absolute top-0 right-0 bg-yellow-400 text-slate-950 text-[9px] uppercase font-black px-2.5 py-0.5 rounded-bl-xl border-l-2 border-b-2 border-slate-950">
                    Next Up Up! ⚡
                  </span>
                )}

                <div className="flex justify-between items-start pr-12 pt-1">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[9px] font-black uppercase ${
                        evt.type === "Match" ? "text-indigo-600" : "text-emerald-700"
                      }`}>
                        {evt.type === "Match" ? "⚽ Match Day" : "🏃 Team Practice"}
                      </span>
                      <span className="text-slate-400 text-[10px]">•</span>
                      <span className="text-slate-500 text-[9px] font-bold">{evt.date}</span>
                    </div>
                    <h5 className="font-black text-slate-950 text-sm">{evt.title}</h5>
                    <p className="text-slate-600 text-xs font-mono mt-1 flex items-center gap-1">
                      <span className="text-slate-400">🕒</span> {evt.time}
                    </p>
                  </div>
                  
                  {/* Status checklist badge */}
                  <div className="text-right shrink-0">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border-2 border-slate-950 shadow-[0_2px_0_0_#000] ${
                      isReady 
                        ? "bg-emerald-400 text-slate-950" 
                        : "bg-yellow-400 text-slate-950"
                    }`}>
                      {isReady ? "Ready!" : `${progress}% packed`}
                    </span>
                    <div className="w-16 bg-emerald-100 h-2 border border-slate-950 rounded-full mt-2.5 overflow-hidden ml-auto">
                      <div 
                        className={`h-full transition-all ${isReady ? "bg-emerald-500" : "bg-yellow-500"}`}
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main expanded checklist section */}
      {activeEvent && (
        <div className="bg-white rounded-3xl border-2 border-slate-950 p-5 shadow-[0_8px_0_0_#1e293b] space-y-5">
          <div className="border-b-2 border-slate-100 pb-4">
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
              Main Logistics Deep-Dive
            </span>
            <h3 className="text-xl font-black text-slate-950 mt-2 uppercase tracking-tight">
              {activeEvent.title}
            </h3>
            {activeEvent.opponent && (
              <p className="text-slate-600 text-xs mt-1 font-semibold">
                VS: <strong className="text-indigo-600">{activeEvent.opponent}</strong>
              </p>
            )}
          </div>

          {/* Location Interactive Card */}
          <div className="bg-blue-50 rounded-2xl p-4 border-2 border-slate-950 shadow-[0_4px_0_0_#1d4ed8]">
            <div className="flex gap-2">
              <MapPin className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs uppercase font-black text-indigo-700 tracking-wider">Location Map Link</span>
                <p className="text-slate-900 font-black text-xs mt-0.5">{activeEvent.locationName}</p>
                <p className="text-slate-600 text-[11px] mt-0.5 font-bold">{activeEvent.locationAddress}</p>
              </div>
            </div>
            
            {/* Playful Map launcher button */}
            <div className="bg-white border-2 border-slate-950 rounded-xl p-3 mt-3 flex justify-between items-center bg-cover bg-center shadow-[0_2px_0_0_#000]">
              <div className="space-y-0.5">
                <p className="text-[9px] text-indigo-600 font-black uppercase">GPS Navigation</p>
                <p className="text-xs font-black text-slate-800">Direct Route to Pitch</p>
              </div>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${activeEvent.locationName} ${activeEvent.locationAddress}`)}`}
                target="_blank"
                rel="no-referrer"
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-2 block transition-all border-2 border-slate-950 shadow-[0_2px_0_0_#000] active:translate-y-0.5 active:shadow-none"
              >
                <ArrowUpRight className="w-4 h-4 text-white stroke-[3px]" />
              </a>
            </div>
          </div>

          {/* Pack together block */}
          <div className="space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div>
                <h4 className="font-black text-slate-950 text-sm">🎒 Kid's Gear Packing List</h4>
                <p className="text-slate-500 text-[10px] mt-0.5 font-bold">Encourage your child to check these off as they pack!</p>
              </div>
              
              {/* Ready Badge Celebration */}
              {calculatePackingProgress(activeEvent) === 100 && (
                <motion.div 
                  initial={{ scale: 0.8, rotate: -5 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="bg-emerald-500 text-white font-black text-[10px] uppercase tracking-wider py-1 px-3 rounded-lg shadow-sm border-2 border-slate-950 shadow-[0_2px_0_0_#000]"
                >
                  🏆 FULLY PACKED
                </motion.div>
              )}
            </div>

            {/* Checkbox list */}
            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {activeEvent.checklist.map((item) => (
                <div 
                  key={item.id}
                  className={`flex justify-between items-center p-3 rounded-xl border-2 transition-all ${
                    item.packed 
                      ? "bg-slate-100 border-slate-200 text-slate-400" 
                      : "bg-white border-slate-950 text-slate-900 shadow-[0_3px_0_0_#cbd5e1]"
                  }`}
                >
                  <button
                    onClick={() => onToggleGearItem(activeEvent.id, item.id)}
                    className="flex items-center gap-3 text-left flex-1"
                  >
                    {item.packed ? (
                      <div className="w-5 h-5 bg-emerald-500 rounded-md flex items-center justify-center shrink-0 border-2 border-slate-950">
                        <Check className="w-3.5 h-3.5 text-white stroke-[4px]" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 border-2 border-slate-950 rounded-md shrink-0 bg-white"></div>
                    )}
                    <span className={`text-xs font-black ${item.packed ? "line-through text-slate-400" : ""}`}>
                      {item.item}
                    </span>
                  </button>

                  {/* Delete option for custom item logs only */}
                  {item.id.startsWith("custom-") && (
                    <button
                      onClick={() => onDeleteGearItem(activeEvent.id, item.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded-md hover:bg-slate-100 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}

              {activeEvent.checklist.length === 0 && (
                <p className="text-slate-400 text-xs text-center py-4">No packing items yet! Add one below.</p>
              )}
            </div>

            {/* Form to add custom item */}
            <form 
              onSubmit={(e) => handleAddItemSubmit(e, activeEvent.id)}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder="Cleats, sunscreen, snacks..."
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="flex-1 bg-slate-50 border-2 border-slate-950 focus:bg-white text-xs px-3.5 py-2.5 rounded-xl outline-none focus:shadow-[0_3px_0_0_#475569] transition-all text-slate-800 font-bold"
              />
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-4 py-2 flex items-center justify-center font-black text-xs shrink-0 shadow-[0_3px_0_0_#c2410c] border-2 border-slate-950 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <Plus className="w-4 h-4 mr-1 stroke-[4px]" /> Add
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
