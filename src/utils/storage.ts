import { CHARACTERS, DEFAULT_QUESTS, THEMES } from '../data/defaults';
import { GameState, Quest, ThemeId } from '../types/game';
import { addDaysYYYYMMDD, getEffectiveDateStr } from './gameLogic';

const STORAGE_KEY = 'questnote_gamified_state_v1';

export function createInitialGameState(): GameState {
  return {
    themeId: 'tech-blue',
    selectedCharacterId: CHARACTERS[0].id,
    level: 1,
    currentXp: 0,
    totalXpEarned: 0,
    streak: 0,
    lastActiveDate: null,
    previousStreakBeforeToday: null,
    previousLastActiveDateBeforeToday: null,
    quests: DEFAULT_QUESTS,
    completedQuestIdsToday: [],
    unlockedMilestones: [],
    simulatedDayOffset: 0,
  };
}

function isValidTheme(id: unknown): id is ThemeId {
  return typeof id === 'string' && THEMES.some((t) => t.id === id);
}

function sanitizeQuests(rawQuests: unknown): Quest[] {
  if (!Array.isArray(rawQuests)) {
    return DEFAULT_QUESTS;
  }
  const validCategories = new Set(['Học tập', 'Sức khỏe', 'Kỹ năng']);
  const validDifficulties = new Set(['Dễ', 'Trung bình', 'Khó']);

  const cleaned = rawQuests.filter((item): item is Quest => {
    if (!item || typeof item !== 'object') return false;
    const candidate = item as Record<string, unknown>;
    return (
      typeof candidate.id === 'string' &&
      typeof candidate.title === 'string' &&
      candidate.title.trim().length > 0 &&
      typeof candidate.category === 'string' &&
      validCategories.has(candidate.category) &&
      typeof candidate.difficulty === 'string' &&
      validDifficulties.has(candidate.difficulty)
    );
  });

  return cleaned;
}

export function loadGameState(): GameState {
  const fallback = createInitialGameState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (!parsed || typeof parsed !== 'object') return fallback;

    const simulatedDayOffset =
      typeof parsed.simulatedDayOffset === 'number' && Number.isFinite(parsed.simulatedDayOffset)
        ? parsed.simulatedDayOffset
        : 0;

    const todayStr = getEffectiveDateStr(simulatedDayOffset);
    const yesterdayStr = addDaysYYYYMMDD(todayStr, -1);

    const lastActiveDate =
      typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null;

    // Nếu người dùng quay lại vào một ngày mới thực tế: tự động reset nhiệm vụ trong ngày
    const isSameDayAsLastActive = lastActiveDate === todayStr;
    const completedQuestIdsToday =
      isSameDayAsLastActive && Array.isArray(parsed.completedQuestIdsToday)
        ? parsed.completedQuestIdsToday.filter((id): id is string => typeof id === 'string')
        : [];

    let streak =
      typeof parsed.streak === 'number' && parsed.streak >= 0 ? Math.floor(parsed.streak) : 0;

    // Nếu đã bỏ lỡ ít nhất 1 ngày hoàn toàn, chuỗi Streak bị đứt
    if (
      streak > 0 &&
      lastActiveDate !== todayStr &&
      lastActiveDate !== yesterdayStr
    ) {
      streak = 0;
    }

    const selectedCharacterId =
      typeof parsed.selectedCharacterId === 'string' &&
      CHARACTERS.some((c) => c.id === parsed.selectedCharacterId)
        ? parsed.selectedCharacterId
        : fallback.selectedCharacterId;

    return {
      themeId: isValidTheme(parsed.themeId) ? parsed.themeId : fallback.themeId,
      selectedCharacterId,
      level: typeof parsed.level === 'number' && parsed.level >= 1 ? Math.floor(parsed.level) : 1,
      currentXp:
        typeof parsed.currentXp === 'number' && parsed.currentXp >= 0
          ? Math.floor(parsed.currentXp)
          : 0,
      totalXpEarned:
        typeof parsed.totalXpEarned === 'number' && parsed.totalXpEarned >= 0
          ? Math.floor(parsed.totalXpEarned)
          : 0,
      streak,
      lastActiveDate,
      previousStreakBeforeToday:
        isSameDayAsLastActive && typeof parsed.previousStreakBeforeToday === 'number'
          ? parsed.previousStreakBeforeToday
          : null,
      previousLastActiveDateBeforeToday:
        isSameDayAsLastActive && typeof parsed.previousLastActiveDateBeforeToday === 'string'
          ? parsed.previousLastActiveDateBeforeToday
          : null,
      quests: sanitizeQuests(parsed.quests),
      completedQuestIdsToday,
      unlockedMilestones: Array.isArray(parsed.unlockedMilestones)
        ? parsed.unlockedMilestones
        : [],
      simulatedDayOffset,
    };
  } catch {
    return fallback;
  }
}

export function saveGameState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Bỏ qua lỗi quota hoặc chế độ ẩn danh bị chặn localStorage
  }
}
