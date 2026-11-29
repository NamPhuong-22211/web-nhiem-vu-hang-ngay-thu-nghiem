import { Flame, Menu, Palette } from 'lucide-react';
import { THEMES } from '../data/defaults';
import { Character, ThemeId } from '../types/game';
import { BrandLogo } from './BrandLogo';
import { CharacterAvatar } from './CharacterAvatar';

interface StatusBarProps {
  character: Character;
  level: number;
  currentXp: number;
  xpNeeded: number;
  streak: number;
  activeThemeId: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  onOpenCharacterModal: () => void;
  onOpenMobileMenu: () => void;
}

export function StatusBar({
  character,
  level,
  currentXp,
  xpNeeded,
  streak,
  activeThemeId,
  onSelectTheme,
  onOpenCharacterModal,
  onOpenMobileMenu,
}: StatusBarProps) {
  const progressPercent = Math.min(100, Math.round((currentXp / xpNeeded) * 100));

  return (
    <header className="sticky top-0 z-30 h-16 bg-[var(--bg-surface)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)] theme-transition">
      <div className="h-full max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Mở menu điều hướng"
            className="lg:hidden p-2 -ml-1 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="lg:hidden hidden sm:block pr-1">
            <BrandLogo compact />
          </div>

          <button
            type="button"
            onClick={onOpenCharacterModal}
            className="flex items-center gap-2.5 text-left rounded-lg p-1 -ml-1 hover:bg-[var(--bg-subtle)] transition-colors min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            title="Xem thông tin và đổi nhân vật"
          >
            <CharacterAvatar character={character} size="xs" />
            <div className="min-w-0 hidden sm:block">
              <div className="text-sm font-semibold text-[var(--text-primary)] truncate max-w-[170px]">
                {character.name}
              </div>
              <div className="text-xs text-[var(--text-muted)] truncate max-w-[170px]">
                {character.title}
              </div>
            </div>
            <span className="sm:hidden text-sm font-semibold text-[var(--text-primary)] truncate max-w-[110px]">
              {character.name}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 sm:gap-6 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex flex-col gap-1 min-w-[110px] sm:min-w-[190px]">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-display font-semibold text-[var(--text-primary)] whitespace-nowrap">
                  Cấp {level}
                </span>
                <span className="font-mono-num text-[var(--text-muted)] whitespace-nowrap">
                  {currentXp} / {xpNeeded} XP
                </span>
              </div>
              <div
                className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden border border-[var(--border-subtle)]"
                role="progressbar"
                aria-valuenow={currentXp}
                aria-valuemin={0}
                aria-valuemax={xpNeeded}
                aria-label="Tiến trình kinh nghiệm lên cấp"
              >
                <div
                  className="h-full bg-[var(--accent)] transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--streak-soft)] border border-[var(--border-subtle)] shrink-0"
              title="Chuỗi ngày hoàn thành nhiệm vụ liên tiếp"
            >
              <Flame
                className="w-4 h-4 shrink-0"
                style={{ color: 'var(--streak-color)' }}
              />
              <span className="font-mono-num text-xs sm:text-sm font-semibold text-[var(--text-primary)] whitespace-nowrap">
                {streak}
                <span className="hidden md:inline font-sans font-medium text-[var(--text-secondary)] ml-1">
                  ngày
                </span>
              </span>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5 pl-3 border-l border-[var(--border-subtle)]"
            role="group"
            aria-label="Chọn bảng màu giao diện"
          >
            <Palette className="w-4 h-4 text-[var(--text-muted)] hidden md:block mr-0.5 shrink-0" />
            {THEMES.map((theme) => {
              const isSelected = activeThemeId === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectTheme(theme.id)}
                  title={`${theme.name} (${theme.modeLabel})`}
                  aria-label={`Chọn giao diện ${theme.name}`}
                  aria-pressed={isSelected}
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isSelected
                      ? 'ring-2 ring-offset-2 ring-[var(--accent)] ring-offset-[var(--bg-surface)] scale-105'
                      : 'hover:scale-105 border border-[var(--border-strong)]'
                  }`}
                  style={{ backgroundColor: theme.swatchColor }}
                >
                  {theme.isDark && (
                    <span className="w-2 h-2 rounded-full bg-slate-900/80" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
