import { useEffect } from 'react';
import { FastForward, X } from 'lucide-react';
import { SimulationNotice } from '../types/game';

interface DaySimulatorButtonProps {
  effectiveTodayStr: string;
  simulatedDayOffset: number;
  notice: SimulationNotice | null;
  onSimulateNextDay: () => void;
  onDismissNotice: () => void;
}

export function DaySimulatorButton({
  effectiveTodayStr,
  simulatedDayOffset,
  notice,
  onSimulateNextDay,
  onDismissNotice,
}: DaySimulatorButtonProps) {
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => {
      onDismissNotice();
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [notice, onDismissNotice]);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 max-w-[calc(100vw-2rem)]">
      {notice && (
        <div
          role="status"
          className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-[var(--shadow-modal)] px-4 py-3 text-xs max-w-xs flex items-start justify-between gap-3 theme-transition"
        >
          <div className="space-y-1">
            <div className="font-semibold text-[var(--text-primary)]">
              Đã chuyển sang ngày {notice.dateStr}
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {notice.streakBroken
                ? 'Hôm qua chưa có nhiệm vụ hoàn thành nên chuỗi Streak đã về 0. Nhiệm vụ hằng ngày đã được làm mới.'
                : notice.currentStreak > 0
                ? `Nhiệm vụ hằng ngày đã được làm mới. Hãy hoàn thành 1 nhiệm vụ hôm nay để nâng Streak lên ${notice.currentStreak + 1} ngày.`
                : 'Nhiệm vụ hằng ngày đã được làm mới sẵn sàng cho ngày mới.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onDismissNotice}
            aria-label="Đóng thông báo ngày mới"
            className="p-1 rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={onSimulateNextDay}
        title={`Chế độ kiểm thử · Ngày đang hiển thị: ${effectiveTodayStr}`}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] border border-[var(--border-strong)] shadow-[var(--shadow-card)] text-xs font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap min-h-[40px]"
      >
        <FastForward className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
        <span>Giả lập qua ngày mới</span>
        <span className="font-mono-num text-[var(--text-muted)] pl-1 border-l border-[var(--border-subtle)]">
          {simulatedDayOffset > 0 ? `+${simulatedDayOffset}d` : effectiveTodayStr}
        </span>
      </button>
    </div>
  );
}
