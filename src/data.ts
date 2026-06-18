import { Drill, Badge, TeamEvent, JournalEntry, PlayerProfile } from "./types";

export const INITIAL_PLAYER_PROFILE: PlayerProfile = {
  name: "Leo",
  avatar: "⚽",
  level: 3,
  xp: 120,
  xpToNextLevel: 250,
  totalDrillsCompleted: 8,
  totalMinutesPlayed: 75,
};

export const DRILLS: Drill[] = [
  {
    id: "drill-1",
    title: "100 Juggle Challenge",
    description: "Keep the ball in the air using your feet, thighs, and chest. Try to reach a total of 100 touches without the ball hitting the ground! Don't fret if it drops, just pick it up and keep counting.",
    category: "Fitness",
    xpAwarded: 50,
    equipment: ["Soccer Ball", "Flat patch of grass / floor"],
    duration: "10 mins",
    videoUrl: "",
    difficulty: "Intermediate",
  },
  {
    id: "drill-2",
    title: "Cone Slalom Dribble",
    description: "Set up 4 cones in a straight line, about 3 feet apart from each other. Weave in and out around the cones as fast as you can. Try to use both your right and left feet (inside and outside of the shoe).",
    category: "Dribbling",
    xpAwarded: 40,
    equipment: ["Soccer Ball", "4 Cones (or plastic cups/shoes)"],
    duration: "8 mins",
    videoUrl: "",
    difficulty: "Beginner",
  },
  {
    id: "drill-3",
    title: "Wall Passer Ace",
    description: "Stand about 5 feet away from a safe, solid wall. Kick the ball using the inside of your foot against the wall, then receive the rebound cleanly with your first touch. Do 20 with your right foot, then 20 with your left foot!",
    category: "Passing",
    xpAwarded: 30,
    equipment: ["Soccer Ball", "Solid outdoor wall or curb"],
    duration: "5 mins",
    videoUrl: "",
    difficulty: "Beginner",
  },
  {
    id: "drill-4",
    title: "Corner Shot Target Practice",
    description: "Create a 6-foot wide goal using two landmarks. Put a target (like a plastic bottle) in each upper or lower corner of the goal. Shoot from 10 yards out, trying to strike with the laces of your cleats and hit the targets!",
    category: "Shooting",
    xpAwarded: 60,
    equipment: ["Soccer Ball", "Goal landmarks", "2 Targets (bottles/cones)"],
    duration: "12 mins",
    videoUrl: "",
    difficulty: "Pro",
  },
];

export const EVENTS: TeamEvent[] = [
  {
    id: "event-1",
    title: "Saturday Match vs. Rockets FC",
    type: "Match",
    date: "June 20, 2026",
    time: "10:00 AM",
    opponent: "Rockets FC (League Rivals)",
    locationName: "Greenwood Soccer Park, Pitch 3",
    locationAddress: "1200 Wilderness Road, Greenwood, WA",
    checklist: [
      { id: "gear-1", item: "Match Jersey (White/Primary)", packed: false },
      { id: "gear-2", item: "Shin Guards (Molded)", packed: false },
      { id: "gear-3", item: "Soccer Cleats", packed: false },
      { id: "gear-4", item: "Large Water Bottle (Cold)", packed: false },
      { id: "gear-5", item: "Soccer Socks & Shorts", packed: false },
    ],
  },
  {
    id: "event-2",
    title: "Midweek Tactical Practice",
    type: "Practice",
    date: "June 23, 2026",
    time: "5:30 PM",
    locationName: "Maplewood Community Turf Field",
    locationAddress: "400 Oak Street, Maplewood, WA",
    checklist: [
      { id: "gear-6", item: "Practice Bib / T-Shirt", packed: false },
      { id: "gear-7", item: "Shin Guards", packed: false },
      { id: "gear-8", item: "Practice Ball (Size 4)", packed: false },
      { id: "gear-9", item: "Water Bottle", packed: false },
    ],
  },
];

export const BADGES: Badge[] = [
  {
    id: "badge-1",
    title: "Dribbling Wizard",
    description: "Successfully navigated the Cone Slalom challenge.",
    iconName: "Zap", // Will render a lightning bolt
    unlocked: true,
    requirement: "Complete Cone Slalom Dribble",
  },
  {
    id: "badge-2",
    title: "Water Boy/Girl",
    description: "Packed gears fully for the first Saturday Match of the month.",
    iconName: "Droplet", // Will render droplet
    unlocked: false,
    requirement: "Check off 100% gear checklist for any major match",
  },
  {
    id: "badge-3",
    title: "7-Day Warrior",
    description: "Logged consecutive training moments for a highly active week.",
    iconName: "Flame", // Will render flame
    unlocked: false,
    requirement: "Practice and complete drills multiple times",
  },
  {
    id: "badge-4",
    title: "Trophy Collector",
    description: "Added a custom keepsake with parent note in the progress journal.",
    iconName: "Trophy", // Will render a Trophy
    unlocked: true,
    requirement: "Post a personal memory note via Parent review",
  },
];

export const PAST_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "journal-1",
    date: "June 15, 2026",
    title: "Left Foot Passing Masterclass",
    notes: "Practiced flat pass technique inside our back garden. Leo kept his balance perfect! Parent Note: 'Great accuracy today! Really good focus keeping his left ankle locked!'",
    type: "Parent Note",
    drillTitle: "Left Foot Passing",
  },
  {
    id: "journal-2",
    date: "June 12, 2026",
    title: "Slalom Drill Personal Record!",
    notes: "Leo completed the Cone Slalom in just 14.8 seconds! Unbelievable quick feet. Set up 4 plastic water canisters as cones.",
    type: "Milestone",
  },
];
