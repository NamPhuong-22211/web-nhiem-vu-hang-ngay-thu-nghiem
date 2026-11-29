import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHARACTERS, THEMES } from '../data/defaults';
import {
  Character,
  GameState,
  LevelUpEvent,
  QuestCategory,
  QuestDifficulty,
  SimulationNotice,
  ThemeId,
  XpGainEvent,
} from '../types/game';
import {
  advanceToNextDay,
  applyXpGain,
  applyXpUndo,
  evaluateStreakOnCompletion,
  evaluateStreakOnUndo,
  getDifficultyXp,
  getEffectiveDateStr,
  getXpRequiredForLevel,
} from '../utils/gameLogic';
import { loadGameState, saveGameState } from '../utils/storage';

export function useGameStore() {
  const [state, setState] = useState<GameState>(() => loadGameState());
  const [levelUpModalEvent, setLevelUpModalEvent] = useState<LevelUpEvent | null>(null);
  const [xpGainEvent, setXpGainEvent] = useState<XpGainEvent | null>(null);
  const [simulationNotice, setSimulationNotice] = useState<SimulationNotice | null>(null);

  // Đồng bộ localStorage mỗi khi trạng thái thay đổi
  useEffect(() => {
    saveGameState(state);
  }, [state]);

  // Đồng bộ CSS Variables Theme & class .dark lên <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.themeId);
    const themeOption = THEMES.find((t) => t.id === state.themeId);
    if (themeOption?.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.themeId]);

  const effectiveTodayStr = useMemo(
    () => getEffectiveDateStr(state.simulatedDayOffset),
    [state.simulatedDayOffset]
  );

  const activeCharacter: Character = useMemo(
    () =>
      CHARACTERS.find((c) => c.id === state.selectedCharacterId) ?? CHARACTERS[0],
    [state.selectedCharacterId]
  );

  const xpNeededForNextLevel = useMemo(
    () => getXpRequiredForLevel(state.level),
    [state.level]
  );

  const setTheme = useCallback((themeId: ThemeId) => {
    setState((prev) => ({ ...prev, themeId }));
  }, []);

  const selectCharacter = useCallback((characterId: string) => {
    setState((prev) => ({ ...prev, selectedCharacterId: characterId }));
  }, []);

  const toggleQuestCompletion = useCallback(
    (questId: string) => {
      const quest = state.quests.find((q) => q.id === questId);
      if (!quest) return;

      const todayStr = getEffectiveDateStr(state.simulatedDayOffset);
      const isAlreadyCompleted = state.completedQuestIdsToday.includes(questId);
      const xpReward = getDifficultyXp(quest.difficulty);

      if (!isAlreadyCompleted) {
        const xpResult = applyXpGain(
          state.level,
          state.currentXp,
          state.totalXpEarned,
          xpReward
        );

        const streakResult = evaluateStreakOnCompletion({
          currentStreak: state.streak,
          lastActiveDate: state.lastActiveDate,
          todayDate: todayStr,
          completedCountTodayBefore: state.completedQuestIdsToday.length,
          previousStreakBeforeToday: state.previousStreakBeforeToday,
          previousLastActiveDateBeforeToday: state.previousLastActiveDateBeforeToday,
        });

        const existingMilestoneLevels = new Set(
          state.unlockedMilestones.map((m) => m.level)
        );
        const newMilestones =
          xpResult.levelUpEvent?.unlockedMilestones.filter(
            (m) => !existingMilestoneLevels.has(m.level)
          ) ?? [];

        setState((prev) => ({
          ...prev,
          level: xpResult.newLevel,
          currentXp: xpResult.newCurrentXp,
          totalXpEarned: xpResult.newTotalXpEarned,
          streak: streakResult.newStreak,
          lastActiveDate: streakResult.newLastActiveDate,
          previousStreakBeforeToday: streakResult.newPreviousStreakBeforeToday,
          previousLastActiveDateBeforeToday:
            streakResult.newPreviousLastActiveDateBeforeToday,
          completedQuestIdsToday: [...prev.completedQuestIdsToday, questId],
          unlockedMilestones: [...prev.unlockedMilestones, ...newMilestones],
        }));

        setXpGainEvent({
          id: `xp-${Date.now()}`,
          questTitle: quest.title,
          category: quest.category,
          xpAmount: xpReward,
          isUndo: false,
          level: xpResult.newLevel,
          currentXp: xpResult.newCurrentXp,
          xpNeeded: getXpRequiredForLevel(xpResult.newLevel),
        });

        if (xpResult.levelUpEvent) {
          setLevelUpModalEvent(xpResult.levelUpEvent);
        }
      } else {
        const xpUndo = applyXpUndo(
          state.level,
          state.currentXp,
          state.totalXpEarned,
          xpReward
        );

        const nextCompletedIds = state.completedQuestIdsToday.filter(
          (id) => id !== questId
        );

        const streakUndo = evaluateStreakOnUndo({
          currentStreak: state.streak,
          lastActiveDate: state.lastActiveDate,
          todayDate: todayStr,
          completedCountTodayAfter: nextCompletedIds.length,
          previousStreakBeforeToday: state.previousStreakBeforeToday,
          previousLastActiveDateBeforeToday: state.previousLastActiveDateBeforeToday,
        });

        setState((prev) => ({
          ...prev,
          level: xpUndo.newLevel,
          currentXp: xpUndo.newCurrentXp,
          totalXpEarned: xpUndo.newTotalXpEarned,
          streak: streakUndo.newStreak,
          lastActiveDate: streakUndo.newLastActiveDate,
          previousStreakBeforeToday: streakUndo.newPreviousStreakBeforeToday,
          previousLastActiveDateBeforeToday:
            streakUndo.newPreviousLastActiveDateBeforeToday,
          completedQuestIdsToday: prev.completedQuestIdsToday.filter(
            (id) => id !== questId
          ),
        }));

        setXpGainEvent({
          id: `xp-${Date.now()}`,
          questTitle: quest.title,
          category: quest.category,
          xpAmount: xpReward,
          isUndo: true,
          level: xpUndo.newLevel,
          currentXp: xpUndo.newCurrentXp,
          xpNeeded: getXpRequiredForLevel(xpUndo.newLevel),
        });
      }
    },
    [state]
  );

  const addQuest = useCallback(
    (payload: { title: string; category: QuestCategory; difficulty: QuestDifficulty }) => {
      const trimmedTitle = payload.title.trim();
      if (!trimmedTitle) return;

      const newQuest = {
        id: `quest-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: trimmedTitle,
        category: payload.category,
        difficulty: payload.difficulty,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        quests: [newQuest, ...prev.quests],
      }));
    },
    []
  );

  const updateQuest = useCallback(
    (
      questId: string,
      payload: { title: string; category: QuestCategory; difficulty: QuestDifficulty }
    ) => {
      const trimmedTitle = payload.title.trim();
      if (!trimmedTitle) return;

      setState((prev) => ({
        ...prev,
        quests: prev.quests.map((q) =>
          q.id === questId
            ? {
                ...q,
                title: trimmedTitle,
                category: payload.category,
                difficulty: payload.difficulty,
              }
            : q
        ),
      }));
    },
    []
  );

  const deleteQuest = useCallback((questId: string) => {
    setState((prev) => ({
      ...prev,
      quests: prev.quests.filter((q) => q.id !== questId),
      completedQuestIdsToday: prev.completedQuestIdsToday.filter(
        (id) => id !== questId
      ),
    }));
  }, []);

  const simulateNextDay = useCallback(() => {
    const result = advanceToNextDay(state);
    setState(result.nextState);
    setSimulationNotice({
      id: `sim-${Date.now()}`,
      dateStr: result.newDateStr,
      streakBroken: result.streakBroken,
      currentStreak: result.nextState.streak,
    });
  }, [state]);

  const dismissLevelUpModal = useCallback(() => {
    setLevelUpModalEvent(null);
  }, []);

  const dismissXpGainEvent = useCallback(() => {
    setXpGainEvent(null);
  }, []);

  const dismissSimulationNotice = useCallback(() => {
    setSimulationNotice(null);
  }, []);

  return {
    state,
    activeCharacter,
    effectiveTodayStr,
    xpNeededForNextLevel,
    levelUpModalEvent,
    xpGainEvent,
    simulationNotice,
    setTheme,
    selectCharacter,
    toggleQuestCompletion,
    addQuest,
    updateQuest,
    deleteQuest,
    simulateNextDay,
    dismissLevelUpModal,
    dismissXpGainEvent,
    dismissSimulationNotice,
  };
}
