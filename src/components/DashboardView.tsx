import {
  ArrowRight,
  Award,
  Check,
  Flame,
  Layers,
  Target,
  TrendingUp,
} from 'lucide-react';
import { CHARACTERS, HERO_BANNER_URL } from '../data/defaults';
import { Character, NavTabId, Quest } from '../types/game';
import { getDifficultyXp } from '../utils/gameLogic';
import { CharacterAvatar } from './CharacterAvatar';

interface DashboardViewProps {
  activeCharacter: Character;
  level: number;
  currentXp: number;
  xpNeeded: number;
  totalXpEarned: number;
  streak: number;
  lastActiveDate: string | null;
  effectiveTodayStr: string;
  unlockedMilestonesCount: number;
  quests: Quest[];
  completedQuestIdsToday: string[];
  onSelectCharacter: (characterId: string) => void;
  onInspectCharacter: (character: Character) => void;
  onToggleQuest: (questId: string) => void;
  onNavigateTab: (tab: NavTabId) => void;
}

export function DashboardView({
  activeCharacter,
  level,
  currentXp,
  xpNeeded,
  totalXpEarned,
  streak,
  lastActiveDate,
  effectiveTodayStr,
  unlockedMilestonesCount,
  quests,
  completedQuestIdsToday,
  onSelectCharacter,
  onInspectCharacter,
  onToggleQuest,
  onNavigateTab,
}: DashboardViewProps) {
  const totalQuests = quests.length;
  const completedCount = quests.filter((q) =>
    completedQuestIdsToday.includes(q.id)
  ).length;
  const completionRate =
    totalQuests > 0 ? Math.round((completedCount / totalQuests) * 100) : 0;

  const uncompletedQuests = quests
    .filter((q) => !completedQuestIdsToday.includes(q.id))
    .slice(0, 3);

  const isCompletedToday =
    lastActiveDate === effectiveTodayStr && completedCount > 0;

  const xpPercent = Math.min(100, Math.round((currentXp / xpNeeded) * 100));

  return (
    <div className="space-y-8">
      {/* Banner Hero trực quan, giàu hình ảnh và ít chữ */}
      <section className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] shadow-[var(--shadow-card)] min-h-[250px] sm:min-h-[280px] flex items-center">
        <img
          src={HERO_BANNER_URL}
          alt="Không gian học viện QuestNote"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/76 to-slate-950/35"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-xl">
            <div className="text-xs font-medium text-slate-300 tracking-wide">
              QuestNote · {activeCharacter.title}
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Xin chào, {activeCharacter.name}
            </h1>

            <div className="space-y-1.5 max-w-sm">
              <div className="flex items-center justify-between text-xs text-slate-200">
                <span className="font-semibold">Cấp {level}</span>
                <span className="font-mono-num">
                  {currentXp} / {xpNeeded} XP
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab('quests')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Thực hiện nhiệm vụ</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onInspectCharacter(activeCharacter)}
                className="px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 text-sm font-medium transition-colors whitespace-nowrap min-h-[44px]"
              >
                Hồ sơ nhân vật
              </button>
            </div>
          </div>

          {/* Nhân vật Chibi 2D cả người đứng nổi bật bên phải */}
          <button
            type="button"
            onClick={() => onInspectCharacter(activeCharacter)}
            title="Xem hồ sơ chi tiết nhân vật"
            className="self-center md:self-auto shrink-0 rounded-2xl bg-white/95 p-2 shadow-xl border border-white/60 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <img
              src={activeCharacter.portraitUrl}
              alt={`Nhân vật Chibi ${activeCharacter.name}`}
              referrerPolicy="no-referrer"
              className="w-36 h-36 sm:w-44 sm:h-44 object-contain"
            />
          </button>
        </div>
      </section>

      {/* Dải 4 thẻ tổng quan nhanh */}
      <section aria-label="Tổng quan tiến độ">
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-card)] theme-transition">
            <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
              <span>Cấp độ</span>
              <TrendingUp className="w-4 h-4 text-[var(--accent-text)]" />
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] font-mono-num">
              Cấp {level}
            </div>
            <div className="mt-1 text-xs text-[var(--text-secondary)] font-mono-num">
              {currentXp}/{xpNeeded} XP
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-card)] theme-transition">
            <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
              <span>Tổng XP</span>
              <Award className="w-4 h-4 text-[var(--accent-text)]" />
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] font-mono-num">
              {totalXpEarned} XP
            </div>
            <div className="mt-1 text-xs text-[var(--text-secondary)] font-mono-num">
              {unlockedMilestonesCount} huy hiệu
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-card)] theme-transition">
            <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
              <span>Chuỗi Streak</span>
              <Flame
                className="w-4 h-4"
                style={{ color: 'var(--streak-color)' }}
              />
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] font-mono-num">
              {streak} ngày
            </div>
            <div className="mt-1 text-xs text-[var(--text-secondary)]">
              {isCompletedToday ? 'Đã giữ chuỗi' : 'Chờ nhiệm vụ'}
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-card)] theme-transition">
            <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
              <span>Hôm nay</span>
              <Target className="w-4 h-4 text-[var(--success)]" />
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] font-mono-num">
              {completionRate}%
            </div>
            <div className="mt-1 text-xs text-[var(--text-secondary)] font-mono-num">
              {completedCount}/{totalQuests} nhiệm vụ
            </div>
          </div>
        </div>
      </section>

      {/* Khu vực chọn nhân vật Chibi 2D trực quan, gọn chữ */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            Chọn nhân vật đồng hành
          </h2>
          <span className="text-xs text-[var(--text-muted)]">
            4 lớp nhân vật Chibi 2D
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {CHARACTERS.map((character) => {
            const isSelected = character.id === activeCharacter.id;
            return (
              <article
                key={character.id}
                className={`rounded-2xl bg-[var(--bg-surface)] border p-4 flex flex-col justify-between gap-4 shadow-[var(--shadow-card)] theme-transition ${
                  isSelected
                    ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => onInspectCharacter(character)}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xl"
                    title={`Xem chi tiết ${character.name}`}
                  >
                    <CharacterAvatar
                      character={character}
                      size="card"
                      className="transition-transform duration-200 hover:scale-[1.02]"
                    />
                  </button>

                  <div className="text-center space-y-0.5">
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {character.name}
                    </h3>
                    <div className="text-xs text-[var(--text-muted)]">
                      {character.title}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onInspectCharacter(character)}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors whitespace-nowrap min-h-[38px]"
                  >
                    Chi tiết
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCharacter(character.id)}
                    disabled={isSelected}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap min-h-[38px] ${
                      isSelected
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] cursor-default'
                        : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>Đang chọn</span>
                      </>
                    ) : (
                      <span>Chọn nhân vật</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Danh sách rút gọn 3 nhiệm vụ chưa hoàn thành */}
      <section className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden theme-transition">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[var(--accent-text)] shrink-0" />
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Nhiệm vụ ưu tiên hôm nay
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('quests')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors whitespace-nowrap self-start sm:self-auto min-h-[38px]"
          >
            <span>Xem tất cả</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>

        {uncompletedQuests.length > 0 ? (
          <ul className="divide-y divide-[var(--border-subtle)]">
            {uncompletedQuests.map((quest) => {
              const xpReward = getDifficultyXp(quest.difficulty);
              return (
                <li
                  key={quest.id}
                  className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[var(--bg-subtle)]/60 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleQuest(quest.id)}
                      aria-label={`Đánh dấu hoàn thành: ${quest.title}`}
                      className="w-6 h-6 rounded-md border border-[var(--border-strong)] hover:border-[var(--accent)] flex items-center justify-center shrink-0 transition-colors bg-[var(--bg-surface)]"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {quest.title}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)] flex items-center gap-1.5">
                        <span>{quest.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{quest.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num text-[var(--accent-text)] font-medium">
                          +{xpReward} XP
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleQuest(quest.id)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent-text)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
                  >
                    Hoàn thành
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="px-6 py-8 text-center space-y-3">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {totalQuests === 0
                ? 'Chưa có nhiệm vụ nào hôm nay.'
                : 'Bạn đã hoàn thành tất cả nhiệm vụ hôm nay!'}
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('quests')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] text-xs font-medium transition-colors"
            >
              <span>Quản lý nhiệm vụ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
