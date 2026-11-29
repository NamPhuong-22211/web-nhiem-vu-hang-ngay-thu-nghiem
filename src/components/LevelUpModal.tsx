import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, ArrowRight, Trophy, X } from 'lucide-react';
import { LevelUpEvent } from '../types/game';
import { getXpRequiredForLevel } from '../utils/gameLogic';

interface LevelUpModalProps {
  event: LevelUpEvent | null;
  characterName: string;
  onClose: () => void;
}

export function LevelUpModal({
  event,
  characterName,
  onClose,
}: LevelUpModalProps) {
  useEffect(() => {
    if (!event) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const palette = ['#2563eb', '#f59e0b', '#10b981', '#818cf8', '#f97316'];

    // Pháo hoa trung tâm ngay khi mở modal
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.58 },
      colors: palette,
      zIndex: 100,
    });

    // Hai loạt pháo hoa bắn chéo từ hai bên
    const sideTimer = window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.12, y: 0.65 },
        colors: palette,
        zIndex: 100,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.88, y: 0.65 },
        colors: palette,
        zIndex: 100,
      });
    }, 220);

    return () => {
      window.clearTimeout(sideTimer);
    };
  }, [event]);

  if (!event) return null;

  const latestMilestone =
    event.unlockedMilestones[event.unlockedMilestones.length - 1];
  const nextThreshold = getXpRequiredForLevel(event.toLevel);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="levelup-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-modal)] overflow-hidden theme-transition">
        <div className="px-6 pt-5 pb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--accent-text)]">
            Thăng cấp thành công
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thông báo thăng cấp"
            className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] min-h-[38px] min-w-[38px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pb-6 pt-2 text-center space-y-5">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent-text)]">
            <Trophy className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2
              id="levelup-modal-title"
              className="font-display text-2xl font-bold text-[var(--text-primary)]"
            >
              Chúc mừng {characterName}!
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Bạn đã đạt mốc{' '}
              <span className="font-mono-num font-bold text-[var(--accent-text)]">
                Cấp {event.toLevel}
              </span>{' '}
              (từ Cấp {event.fromLevel}) với tổng{' '}
              <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                {event.totalXp} XP
              </span>
              .
            </p>
          </div>

          {latestMilestone && (
            <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 text-left space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)]">
                <Award className="w-4 h-4 shrink-0" />
                <span>Phần thưởng mở khóa · Cấp {latestMilestone.level}</span>
              </div>
              <div className="font-display text-base font-bold text-[var(--text-primary)]">
                Danh hiệu: {latestMilestone.badgeTitle}
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {latestMilestone.rewardDescription}
              </p>
            </div>
          )}

          <div className="text-xs text-[var(--text-muted)] font-mono-num">
            Mục tiêu kế tiếp: {nextThreshold} XP để lên Cấp {event.toLevel + 1}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] text-sm font-medium transition-colors min-h-[44px]"
          >
            <span>Tiếp tục hành trình</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
