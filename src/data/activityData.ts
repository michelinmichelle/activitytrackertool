export interface Activity {
  id: string;
  name: string;
  emoji: string;
  color: string;
  percentage: number;
}

export interface RolePreset {
  role: string;
  label: string;
  emoji: string;
  description: string;
  activities: Activity[];
}

export const ACTIVITY_COLORS: Record<string, string> = {
  "code-review": "#3B82F6",
  coding: "#10B981",
  meetings: "#F59E0B",
  mentoring: "#8B5CF6",
  "arch-design": "#EC4899",
  planning: "#06B6D4",
  documentation: "#F97316",
  debugging: "#EF4444",
  "all-hands": "#14B8A6",
  learning: "#A855F7",
};

export const rolePresets: RolePreset[] = [
  {
    role: "tech-lead",
    label: "Tech Lead",
    emoji: "👑",
    description: "Leading the technical vision & team growth",
    activities: [
      { id: "code-review", name: "Code Review", emoji: "🔍", color: ACTIVITY_COLORS["code-review"], percentage: 18 },
      { id: "coding", name: "Coding", emoji: "💻", color: ACTIVITY_COLORS["coding"], percentage: 12 },
      { id: "meetings", name: "Meetings", emoji: "📅", color: ACTIVITY_COLORS["meetings"], percentage: 18 },
      { id: "mentoring", name: "Mentoring", emoji: "🧑‍🏫", color: ACTIVITY_COLORS["mentoring"], percentage: 12 },
      { id: "arch-design", name: "Architecture Design", emoji: "🏗️", color: ACTIVITY_COLORS["arch-design"], percentage: 12 },
      { id: "planning", name: "Planning", emoji: "📋", color: ACTIVITY_COLORS["planning"], percentage: 8 },
      { id: "documentation", name: "Documentation", emoji: "📝", color: ACTIVITY_COLORS["documentation"], percentage: 3 },
      { id: "debugging", name: "Debugging", emoji: "🐛", color: ACTIVITY_COLORS["debugging"], percentage: 2 },
      { id: "all-hands", name: "全体大会", emoji: "🏛️", color: ACTIVITY_COLORS["all-hands"], percentage: 8 },
      { id: "learning", name: "学习流程和新技术", emoji: "📚", color: ACTIVITY_COLORS["learning"], percentage: 7 },
    ],
  },
  {
    role: "senior-engineer",
    label: "Senior Engineer",
    emoji: "⚡",
    description: "Building robust systems & shipping features",
    activities: [
      { id: "code-review", name: "Code Review", emoji: "🔍", color: ACTIVITY_COLORS["code-review"], percentage: 13 },
      { id: "coding", name: "Coding", emoji: "💻", color: ACTIVITY_COLORS["coding"], percentage: 30 },
      { id: "meetings", name: "Meetings", emoji: "📅", color: ACTIVITY_COLORS["meetings"], percentage: 8 },
      { id: "mentoring", name: "Mentoring", emoji: "🧑‍🏫", color: ACTIVITY_COLORS["mentoring"], percentage: 5 },
      { id: "arch-design", name: "Architecture Design", emoji: "🏗️", color: ACTIVITY_COLORS["arch-design"], percentage: 8 },
      { id: "planning", name: "Planning", emoji: "📋", color: ACTIVITY_COLORS["planning"], percentage: 5 },
      { id: "documentation", name: "Documentation", emoji: "📝", color: ACTIVITY_COLORS["documentation"], percentage: 5 },
      { id: "debugging", name: "Debugging", emoji: "🐛", color: ACTIVITY_COLORS["debugging"], percentage: 13 },
      { id: "all-hands", name: "全体大会", emoji: "🏛️", color: ACTIVITY_COLORS["all-hands"], percentage: 5 },
      { id: "learning", name: "学习流程和新技术", emoji: "📚", color: ACTIVITY_COLORS["learning"], percentage: 8 },
    ],
  },
];