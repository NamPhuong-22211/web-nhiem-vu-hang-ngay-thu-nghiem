import { ArrowLeft, CheckCircle2, Construction } from 'lucide-react';
import { NavTabId, NavTabItem } from '../types/game';

interface ComingSoonViewProps {
  tab: NavTabItem;
  onNavigateTab: (tab: NavTabId) => void;
}

export function ComingSoonView({ tab, onNavigateTab }: ComingSoonViewProps) {
  return (
    <div className="max-w-2xl mx-auto py-8 sm:py-12">
      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-10 shadow-[var(--shadow-card)] space-y-6 theme-transition">
        <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)] flex items-center justify-center">
          <Construction className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-medium text-[var(--accent-text)]">
            {tab.label} · Đang phát triển
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            {tab.comingSoonTitle ?? `${tab.label} đang phát triển`}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {tab.comingSoonDescription ??
              'Tính năng này đang được hoàn thiện và sẽ sớm ra mắt ở các bản cập nhật tiếp theo.'}
          </p>
        </div>

        {tab.plannedFeatures && tab.plannedFeatures.length > 0 && (
          <div className="pt-5 border-t border-[var(--border-subtle)] space-y-3">
            <h2 className="text-xs font-semibold text-[var(--text-muted)]">
              Các tính năng dự kiến bổ sung
            </h2>
            <ul className="space-y-2.5">
              {tab.plannedFeatures.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateTab('dashboard')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] text-sm font-medium transition-colors min-h-[42px]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Quay lại Trang chủ</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('quests')}
            className="px-4 py-2.5 rounded-lg text-sm font-medium border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors min-h-[42px]"
          >
            Làm nhiệm vụ hằng ngày
          </button>
        </div>
      </div>
    </div>
  );
}
