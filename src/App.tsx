import { useState } from 'react';
import { NAV_TABS } from './data/defaults';
import { CharacterModal } from './components/CharacterModal';
import { ComingSoonView } from './components/ComingSoonView';
import { DailyQuestsView } from './components/DailyQuestsView';
import { DashboardView } from './components/DashboardView';
import { DaySimulatorButton } from './components/DaySimulatorButton';
import { LevelUpModal } from './components/LevelUpModal';
import { Sidebar } from './components/Sidebar';
import { StatusBar } from './components/StatusBar';
import { XpRewardPanel } from './components/XpRewardPanel';
import { useGameStore } from './hooks/useGameStore';
import { Character, NavTabId } from './types/game';

export default function App() {
  const {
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
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<NavTabId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inspectedCharacter, setInspectedCharacter] = useState<Character | null>(null);

  const uncompletedCount = state.quests.filter(
    (q) => !state.completedQuestIdsToday.includes(q.id)
  ).length;

  const activeTabInfo =
    NAV_TABS.find((t) => t.id === activeTab) ?? NAV_TABS[0];

  return (
    <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--text-primary)] theme-transition">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        effectiveTodayStr={effectiveTodayStr}
        simulatedDayOffset={state.simulatedDayOffset}
        uncompletedCount={uncompletedCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <StatusBar
          character={activeCharacter}
          level={state.level}
          currentXp={state.currentXp}
          xpNeeded={xpNeededForNextLevel}
          streak={state.streak}
          activeThemeId={state.themeId}
          onSelectTheme={setTheme}
          onOpenCharacterModal={() => setInspectedCharacter(activeCharacter)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24">
          {activeTab === 'dashboard' && (
            <DashboardView
              activeCharacter={activeCharacter}
              level={state.level}
              currentXp={state.currentXp}
              xpNeeded={xpNeededForNextLevel}
              totalXpEarned={state.totalXpEarned}
              streak={state.streak}
              lastActiveDate={state.lastActiveDate}
              effectiveTodayStr={effectiveTodayStr}
              unlockedMilestonesCount={state.unlockedMilestones.length}
              quests={state.quests}
              completedQuestIdsToday={state.completedQuestIdsToday}
              onSelectCharacter={selectCharacter}
              onInspectCharacter={setInspectedCharacter}
              onToggleQuest={toggleQuestCompletion}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'quests' && (
            <DailyQuestsView
              quests={state.quests}
              completedQuestIdsToday={state.completedQuestIdsToday}
              effectiveTodayStr={effectiveTodayStr}
              onToggleQuest={toggleQuestCompletion}
              onAddQuest={addQuest}
              onUpdateQuest={updateQuest}
              onDeleteQuest={deleteQuest}
            />
          )}

          {activeTab !== 'dashboard' && activeTab !== 'quests' && (
            <ComingSoonView tab={activeTabInfo} onNavigateTab={setActiveTab} />
          )}
        </main>
      </div>

      <XpRewardPanel event={xpGainEvent} onDismiss={dismissXpGainEvent} />

      <CharacterModal
        character={inspectedCharacter}
        activeCharacterId={activeCharacter.id}
        onSelectCharacter={selectCharacter}
        onInspectAnother={setInspectedCharacter}
        onClose={() => setInspectedCharacter(null)}
      />

      <LevelUpModal
        event={levelUpModalEvent}
        characterName={activeCharacter.name}
        onClose={dismissLevelUpModal}
      />

      <DaySimulatorButton
        effectiveTodayStr={effectiveTodayStr}
        simulatedDayOffset={state.simulatedDayOffset}
        notice={simulationNotice}
        onSimulateNextDay={simulateNextDay}
        onDismissNotice={dismissSimulationNotice}
      />
    </div>
  );
}
