export interface Drill {
  id: string;
  title: string;
  description: string;
  category: "Dribbling" | "Passing" | "Shooting" | "Fitness";
  xpAwarded: number;
  equipment: string[];
  duration: string;
  videoUrl: string;
  gifUrl?: string;
  difficulty: "Beginner" | "Intermediate" | "Pro";
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon identifier
  unlocked: boolean;
  requirement: string;
}

export interface ChecklistItem {
  id: string;
  item: string;
  packed: boolean;
}

export interface TeamEvent {
  id: string;
  title: string;
  type: "Match" | "Practice" | "Meeting";
  date: string;
  time: string;
  opponent?: string;
  locationName: string;
  locationAddress: string;
  checklist: ChecklistItem[];
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  notes: string;
  type: "Milestone" | "Drill" | "Parent Note";
  photoUrl?: string;
  drillTitle?: string;
}

export interface PlayerProfile {
  name: string;
  avatar: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  totalDrillsCompleted: number;
  totalMinutesPlayed: number;
}
