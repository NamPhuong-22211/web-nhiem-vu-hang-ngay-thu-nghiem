import { useEffect } from 'react';
import { Award, RotateCcw, X } from 'lucide-react';
import { XpGainEvent } from '../types/game';

interface XpRewardPanelProps {
  event: XpGainEvent | null;
  onDismiss: () => void;
}

export function XpRewardPanel({ event, onDismiss }: XpRewardPanelProps) {
  useEffect(() => {
    if (!event) return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [event, onDismiss]);

  if (!event) return null;

  const progressPercent = Math.min(
    100,
    Math.round((event.currentXp / event.xpNeeded) * 100)
  );

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-[var(--shadow-modal)] p-4 theme-transition animate-[fadeSlideIn_220ms_cubic-bezier(0.16,1,0.3,1)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              event.isUndo
                ? 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
            }`}
          >
            {event.isUndo ? (
              <RotateCcw className="w-5 h-5" />
            ) : (
              <Award className="w-5 h-5" />
            )}
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <span
                className={`font-mono-num text-base font-bold ${
                  event.isUndo
                    ? 'text-[var(--text-secondary)]'
                    : 'text-[var(--accent-text)]'
                }`}
              >
                {event.isUndo ? `-${event.xpAmount} XP` : `+${event.xpAmount} XP`}
              </span>
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {event.isUndo ? 'Đã hoàn tác' : 'Hoàn thành nhiệm vụ'}
              </span>
            </div>
            <p className="text-xs font-medium text-[var(--text-primary)] truncate">
              {event.questTitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Đóng bảng cộng XP"
          className="p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[var(--text-primary)]">
            Cấp {event.level}
          </span>
          <span className="font-mono-num text-[var(--text-muted)]">
            {event.currentXp} / {event.xpNeeded} XP ({progressPercent}%)
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
