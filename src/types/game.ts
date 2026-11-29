export type ThemeId = 'tech-blue' | 'dark-indigo' | 'energy-green' | 'sunset-amber';

export type NavTabId =
  | 'dashboard'
  | 'quests'
  | 'schedule'
  | 'arena'
  | 'events'
  | 'shop'
  | 'about';

export type QuestCategory = 'Học tập' | 'Sức khỏe' | 'Kỹ năng';

export type QuestDifficulty = 'Dễ' | 'Trung bình' | 'Khó';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  modeLabel: string;
  isDark: boolean;
  swatchColor: string;
  surfacePreview: string;
}

export interface CharacterStat {
  label: string;
  value: number;
}

export interface Character {
  id: string;
  name: string;
  title: string;
  archetype: string;
  personality: string;
  passiveName: string;
  passiveDescription: string;
  portraitUrl: string;
  accentHex: string;
  stats: CharacterStat[];
}

export interface Quest {
  id: string;
  title: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  createdAt: string;
}

export interface MilestoneReward {
  level: number;
  badgeTitle: string;
  rewardDescription: string;
}

export interface LevelUpEvent {
  fromLevel: number;
  toLevel: number;
  unlockedMilestones: MilestoneReward[];
  totalXp: number;
}

export interface XpGainEvent {
  id: string;
  questTitle: string;
  category: QuestCategory;
  xpAmount: number;
  isUndo: boolean;
  level: number;
  currentXp: number;
  xpNeeded: number;
}

export interface NavTabItem {
  id: NavTabId;
  label: string;
  isReady: boolean;
  comingSoonTitle?: string;
  comingSoonDescription?: string;
  plannedFeatures?: string[];
}

export interface GameState {
  themeId: ThemeId;
  selectedCharacterId: string;
  level: number;
  currentXp: number;
  totalXpEarned: number;
  streak: number;
  lastActiveDate: string | null;
  previousStreakBeforeToday: number | null;
  previousLastActiveDateBeforeToday: string | null;
  quests: Quest[];
  completedQuestIdsToday: string[];
  unlockedMilestones: MilestoneReward[];
  simulatedDayOffset: number;
}

export interface SimulationNotice {
  id: string;
  dateStr: string;
  streakBroken: boolean;
  currentStreak: number;
}
