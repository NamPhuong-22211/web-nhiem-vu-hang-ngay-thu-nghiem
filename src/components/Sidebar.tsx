import {
  Award,
  CalendarDays,
  CheckSquare,
  Home,
  Info,
  ShoppingBag,
  Swords,
  X,
} from 'lucide-react';
import { NAV_TABS } from '../data/defaults';
import { NavTabId } from '../types/game';
import { BrandLogo } from './BrandLogo';

interface SidebarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  effectiveTodayStr: string;
  simulatedDayOffset: number;
  uncompletedCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function TabIcon({ id }: { id: NavTabId }) {
  const cls = 'w-4 h-4 shrink-0';
  switch (id) {
    case 'dashboard':
      return <Home className={cls} />;
    case 'quests':
      return <CheckSquare className={cls} />;
    case 'schedule':
      return <CalendarDays className={cls} />;
    case 'arena':
      return <Swords className={cls} />;
    case 'events':
      return <Award className={cls} />;
    case 'shop':
      return <ShoppingBag className={cls} />;
    case 'about':
      return <Info className={cls} />;
  }
}

export function Sidebar({
  activeTab,
  onSelectTab,
  effectiveTodayStr,
  simulatedDayOffset,
  uncompletedCount,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const primaryTabs = NAV_TABS.filter((t) => t.isReady);
  const upcomingTabs = NAV_TABS.filter((t) => !t.isReady);

  const handleNavClick = (tabId: NavTabId) => {
    onSelectTab(tabId);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] theme-transition">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[var(--border-subtle)] shrink-0">
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
        >
          <BrandLogo showSubtitle />
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Đóng menu điều hướng"
          className="lg:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] min-h-[40px] min-w-[40px] flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav
        aria-label="Điều hướng chính"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-6"
      >
        <div>
          <div className="px-3 mb-2 text-xs font-medium text-[var(--text-muted)]">
            Không gian chính
          </div>
          <ul className="space-y-1">
            {primaryTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(tab.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[40px] whitespace-nowrap ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <TabIcon id={tab.id} />
                      <span className="truncate">{tab.label}</span>
                    </span>
                    {tab.id === 'quests' && uncompletedCount > 0 && (
                      <span className="font-mono-num text-xs text-[var(--text-muted)] shrink-0">
                        {uncompletedCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="pt-4 border-t border-[var(--border-subtle)]">
          <div className="px-3 mb-2 text-xs font-medium text-[var(--text-muted)]">
            Mở rộng học viện
          </div>
          <ul className="space-y-1">
            {upcomingTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(tab.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[40px] whitespace-nowrap ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <TabIcon id={tab.id} />
                      <span className="truncate">{tab.label}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div className="p-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] space-y-1">
        <div className="flex items-center justify-between">
          <span>Ngày học tập</span>
          <span className="font-mono-num text-[var(--text-secondary)] font-medium">
            {effectiveTodayStr}
          </span>
        </div>
        {simulatedDayOffset > 0 && (
          <div className="text-[11px] text-[var(--accent-text)]">
            Đang giả lập +{simulatedDayOffset} ngày
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
