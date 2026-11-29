import { DIFFICULTY_XP_MAP, PRESET_MILESTONES } from '../data/defaults';
import {
  GameState,
  LevelUpEvent,
  MilestoneReward,
  QuestDifficulty,
} from '../types/game';

/**
 * Công thức XP cần để vượt qua cấp độ n:
 * Level 1 -> Level 2: 100 XP
 * Level n -> Level n+1: 100 + (n - 1) * 50 XP
 */
export function getXpRequiredForLevel(level: number): number {
  const safeLevel = Math.max(1, Math.floor(level));
  return 100 + (safeLevel - 1) * 50;
}

export function getDifficultyXp(difficulty: QuestDifficulty): number {
  return DIFFICULTY_XP_MAP[difficulty];
}

export function getMilestoneForLevel(level: number): MilestoneReward {
  if (PRESET_MILESTONES[level]) {
    return PRESET_MILESTONES[level];
  }
  return {
    level,
    badgeTitle: `Học Viên Cấp ${level}`,
    rewardDescription: `Mở khóa huy hiệu chinh phục cột mốc Cấp ${level}.`,
  };
}

export function formatDateYYYYMMDD(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getEffectiveDateStr(offsetDays: number, baseDate: Date = new Date()): string {
  const target = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate() + offsetDays
  );
  return formatDateYYYYMMDD(target);
}

export function addDaysYYYYMMDD(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  return formatDateYYYYMMDD(dt);
}

export interface XpGainResult {
  newLevel: number;
  newCurrentXp: number;
  newTotalXpEarned: number;
  levelUpEvent: LevelUpEvent | null;
}

export function applyXpGain(
  level: number,
  currentXp: number,
  totalXpEarned: number,
  xpToAdd: number
): XpGainResult {
  const startLevel = level;
  let nextLevel = level;
  let nextXp = currentXp + xpToAdd;
  const nextTotal = totalXpEarned + xpToAdd;
  const unlockedMilestones: MilestoneReward[] = [];

  while (nextXp >= getXpRequiredForLevel(nextLevel)) {
    nextXp -= getXpRequiredForLevel(nextLevel);
    nextLevel += 1;
    unlockedMilestones.push(getMilestoneForLevel(nextLevel));
  }

  const levelUpEvent: LevelUpEvent | null =
    nextLevel > startLevel
      ? {
          fromLevel: startLevel,
          toLevel: nextLevel,
          unlockedMilestones,
          totalXp: nextTotal,
        }
      : null;

  return {
    newLevel: nextLevel,
    newCurrentXp: nextXp,
    newTotalXpEarned: nextTotal,
    levelUpEvent,
  };
}

export interface XpUndoResult {
  newLevel: number;
  newCurrentXp: number;
  newTotalXpEarned: number;
}

export function applyXpUndo(
  level: number,
  currentXp: number,
  totalXpEarned: number,
  xpToRemove: number
): XpUndoResult {
  let nextLevel = level;
  let nextXp = currentXp - xpToRemove;
  const nextTotal = Math.max(0, totalXpEarned - xpToRemove);

  while (nextXp < 0 && nextLevel > 1) {
    nextLevel -= 1;
    nextXp += getXpRequiredForLevel(nextLevel);
  }

  if (nextLevel === 1 && nextXp < 0) {
    nextXp = 0;
  }

  return {
    newLevel: nextLevel,
    newCurrentXp: nextXp,
    newTotalXpEarned: nextTotal,
  };
}

export interface StreakEvaluationResult {
  newStreak: number;
  newLastActiveDate: string | null;
  newPreviousStreakBeforeToday: number | null;
  newPreviousLastActiveDateBeforeToday: string | null;
}

export function evaluateStreakOnCompletion(params: {
  currentStreak: number;
  lastActiveDate: string | null;
  todayDate: string;
  completedCountTodayBefore: number;
  previousStreakBeforeToday: number | null;
  previousLastActiveDateBeforeToday: string | null;
}): StreakEvaluationResult {
  const {
    currentStreak,
    lastActiveDate,
    todayDate,
    completedCountTodayBefore,
    previousStreakBeforeToday,
    previousLastActiveDateBeforeToday,
  } = params;

  // Đã có nhiệm vụ hoàn thành hôm nay -> không cộng dồn Streak nhiều lần trong cùng ngày
  if (completedCountTodayBefore > 0 && lastActiveDate === todayDate) {
    return {
      newStreak: currentStreak,
      newLastActiveDate: lastActiveDate,
      newPreviousStreakBeforeToday: previousStreakBeforeToday,
      newPreviousLastActiveDateBeforeToday: previousLastActiveDateBeforeToday,
    };
  }

  const yesterdayDate = addDaysYYYYMMDD(todayDate, -1);
  let newStreak = 1;

  if (lastActiveDate === yesterdayDate) {
    newStreak = currentStreak + 1;
  } else if (lastActiveDate === todayDate) {
    newStreak = Math.max(1, currentStreak);
  } else {
    // Ngày đầu tiên hoặc bị đứt quãng -> đặt Streak = 1
    newStreak = 1;
  }

  return {
    newStreak,
    newLastActiveDate: todayDate,
    newPreviousStreakBeforeToday: currentStreak,
    newPreviousLastActiveDateBeforeToday: lastActiveDate,
  };
}

export function evaluateStreakOnUndo(params: {
  currentStreak: number;
  lastActiveDate: string | null;
  todayDate: string;
  completedCountTodayAfter: number;
  previousStreakBeforeToday: number | null;
  previousLastActiveDateBeforeToday: string | null;
}): StreakEvaluationResult {
  const {
    currentStreak,
    lastActiveDate,
    todayDate,
    completedCountTodayAfter,
    previousStreakBeforeToday,
    previousLastActiveDateBeforeToday,
  } = params;

  if (completedCountTodayAfter === 0 && lastActiveDate === todayDate) {
    return {
      newStreak: previousStreakBeforeToday ?? 0,
      newLastActiveDate: previousLastActiveDateBeforeToday ?? null,
      newPreviousStreakBeforeToday: null,
      newPreviousLastActiveDateBeforeToday: null,
    };
  }

  return {
    newStreak: currentStreak,
    newLastActiveDate: lastActiveDate,
    newPreviousStreakBeforeToday: previousStreakBeforeToday,
    newPreviousLastActiveDateBeforeToday: previousLastActiveDateBeforeToday,
  };
}

export interface DayAdvanceResult {
  nextState: GameState;
  newDateStr: string;
  streakBroken: boolean;
}

export function advanceToNextDay(state: GameState): DayAdvanceResult {
  const nextOffset = state.simulatedDayOffset + 1;
  const newDateStr = getEffectiveDateStr(nextOffset);
  const yesterdayStr = addDaysYYYYMMDD(newDateStr, -1);

  const wasActiveYesterday = state.lastActiveDate === yesterdayStr;
  const streakBroken = state.streak > 0 && !wasActiveYesterday;

  return {
    nextState: {
      ...state,
      simulatedDayOffset: nextOffset,
      completedQuestIdsToday: [],
      previousStreakBeforeToday: null,
      previousLastActiveDateBeforeToday: null,
      streak: streakBroken ? 0 : state.streak,
    },
    newDateStr,
    streakBroken,
  };
}
