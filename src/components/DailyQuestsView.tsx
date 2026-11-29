import { useMemo, useState } from 'react';
import {
  Check,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { DIFFICULTY_XP_MAP } from '../data/defaults';
import { Quest, QuestCategory, QuestDifficulty } from '../types/game';
import { getDifficultyXp } from '../utils/gameLogic';

interface DailyQuestsViewProps {
  quests: Quest[];
  completedQuestIdsToday: string[];
  effectiveTodayStr: string;
  onToggleQuest: (questId: string) => void;
  onAddQuest: (payload: {
    title: string;
    category: QuestCategory;
    difficulty: QuestDifficulty;
  }) => void;
  onUpdateQuest: (
    questId: string,
    payload: {
      title: string;
      category: QuestCategory;
      difficulty: QuestDifficulty;
    }
  ) => void;
  onDeleteQuest: (questId: string) => void;
}

const CATEGORIES: QuestCategory[] = ['Học tập', 'Sức khỏe', 'Kỹ năng'];
const DIFFICULTIES: QuestDifficulty[] = ['Dễ', 'Trung bình', 'Khó'];

export function DailyQuestsView({
  quests,
  completedQuestIdsToday,
  effectiveTodayStr,
  onToggleQuest,
  onAddQuest,
  onUpdateQuest,
  onDeleteQuest,
}: DailyQuestsViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'Tất cả' | QuestCategory>('Tất cả');
  const [statusFilter, setStatusFilter] = useState<'Tất cả' | 'Chưa xong' | 'Đã xong'>('Tất cả');

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingQuest, setEditingQuest] = useState<Quest | null>(null);
  const [titleInput, setTitleInput] = useState('');
  const [categoryInput, setCategoryInput] = useState<QuestCategory>('Học tập');
  const [difficultyInput, setDifficultyInput] = useState<QuestDifficulty>('Trung bình');
  const [formError, setFormError] = useState('');

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const completedCount = useMemo(
    () => quests.filter((q) => completedQuestIdsToday.includes(q.id)).length,
    [quests, completedQuestIdsToday]
  );

  const earnedXpToday = useMemo(
    () =>
      quests.reduce((sum, q) => {
        if (completedQuestIdsToday.includes(q.id)) {
          return sum + getDifficultyXp(q.difficulty);
        }
        return sum;
      }, 0),
    [quests, completedQuestIdsToday]
  );

  const filteredQuests = useMemo(() => {
    return quests.filter((quest) => {
      const matchCategory =
        categoryFilter === 'Tất cả' || quest.category === categoryFilter;
      const isDone = completedQuestIdsToday.includes(quest.id);
      const matchStatus =
        statusFilter === 'Tất cả' ||
        (statusFilter === 'Đã xong' && isDone) ||
        (statusFilter === 'Chưa xong' && !isDone);
      return matchCategory && matchStatus;
    });
  }, [quests, categoryFilter, statusFilter, completedQuestIdsToday]);

  const openCreateModal = () => {
    setEditingQuest(null);
    setTitleInput('');
    setCategoryInput('Học tập');
    setDifficultyInput('Trung bình');
    setFormError('');
    setFormModalOpen(true);
  };

  const openEditModal = (quest: Quest) => {
    setEditingQuest(quest);
    setTitleInput(quest.title);
    setCategoryInput(quest.category);
    setDifficultyInput(quest.difficulty);
    setFormError('');
    setFormModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = titleInput.trim();
    if (!trimmed) {
      setFormError('Vui lòng nhập tên nhiệm vụ.');
      return;
    }

    if (editingQuest) {
      onUpdateQuest(editingQuest.id, {
        title: trimmed,
        category: categoryInput,
        difficulty: difficultyInput,
      });
    } else {
      onAddQuest({
        title: trimmed,
        category: categoryInput,
        difficulty: difficultyInput,
      });
    }
    setFormModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề & nút tạo mới */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Nhiệm vụ hằng ngày
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Ngày <span className="font-mono-num font-medium">{effectiveTodayStr}</span> · Đã hoàn thành{' '}
            <span className="font-mono-num font-medium text-[var(--text-primary)]">
              {completedCount}/{quests.length}
            </span>{' '}
            nhiệm vụ · Nhận{' '}
            <span className="font-mono-num font-medium text-[var(--accent-text)]">
              +{earnedXpToday} XP
            </span>{' '}
            hôm nay
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>Tạo nhiệm vụ mới</span>
        </button>
      </div>

      {/* Bộ lọc danh mục và trạng thái */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] self-start"
          role="group"
          aria-label="Lọc theo danh mục"
        >
          {(['Tất cả', ...CATEGORIES] as const).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap min-h-[34px] ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] self-start"
          role="group"
          aria-label="Lọc theo trạng thái"
        >
          {(['Tất cả', 'Chưa xong', 'Đã xong'] as const).map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap min-h-[34px] ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bảng danh sách nhiệm vụ */}
      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden theme-transition">
        {filteredQuests.length > 0 ? (
          <ul className="divide-y divide-[var(--border-subtle)]">
            {filteredQuests.map((quest) => {
              const isCompleted = completedQuestIdsToday.includes(quest.id);
              const xpReward = getDifficultyXp(quest.difficulty);
              const isConfirmingDelete = confirmDeleteId === quest.id;

              return (
                <li
                  key={quest.id}
                  className={`px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                    isCompleted
                      ? 'bg-[var(--bg-subtle)]/40'
                      : 'hover:bg-[var(--bg-subtle)]/50'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onToggleQuest(quest.id)}
                      aria-label={
                        isCompleted
                          ? `Bỏ đánh dấu và hoàn tác XP cho ${quest.title}`
                          : `Đánh dấu hoàn thành ${quest.title}`
                      }
                      aria-pressed={isCompleted}
                      className={`mt-0.5 sm:mt-0 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        isCompleted
                          ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-fg)]'
                          : 'bg-[var(--bg-surface)] border-[var(--border-strong)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {isCompleted && <Check className="w-4 h-4 stroke-[2.5]" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-sm sm:text-[15px] font-medium transition-colors ${
                          isCompleted
                            ? 'line-through text-[var(--text-muted)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {quest.title}
                      </div>

                      <div className="mt-1 text-xs text-[var(--text-muted)] flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>{quest.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>Mức {quest.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-mono-num font-medium ${
                            isCompleted
                              ? 'text-[var(--success)]'
                              : 'text-[var(--accent-text)]'
                          }`}
                        >
                          +{xpReward} XP
                        </span>
                        {isCompleted && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[var(--success)] font-medium">
                              <Lock className="w-3 h-3 shrink-0" />
                              <span>Đã nhận XP hôm nay</span>
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                    {isCompleted && (
                      <button
                        type="button"
                        onClick={() => onToggleQuest(quest.id)}
                        title="Bỏ tick và trừ lại số XP vừa cộng"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors whitespace-nowrap min-h-[36px]"
                      >
                        <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                        <span>Hoàn tác</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openEditModal(quest)}
                      aria-label={`Chỉnh sửa ${quest.title}`}
                      title="Chỉnh sửa nhiệm vụ"
                      className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    {!isConfirmingDelete ? (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(quest.id)}
                        aria-label={`Xóa ${quest.title}`}
                        title="Xóa nhiệm vụ"
                        className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--danger-soft)] hover:text-[var(--danger)] transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteQuest(quest.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--danger)] text-white hover:opacity-90 transition-opacity whitespace-nowrap min-h-[34px]"
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] whitespace-nowrap min-h-[34px]"
                        >
                          Hủy
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="px-6 py-12 text-center space-y-3">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              Không tìm thấy nhiệm vụ nào phù hợp với bộ lọc hiện tại.
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Thử đổi bộ lọc hoặc tạo một nhiệm vụ mới cho kế hoạch học tập hôm nay.
            </p>
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] text-xs font-medium transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tạo nhiệm vụ mới</span>
            </button>
          </div>
        )}
      </div>

      {/* Modal Thêm / Chỉnh sửa nhiệm vụ */}
      {formModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quest-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-modal)] overflow-hidden">
            <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <h2
                id="quest-modal-title"
                className="font-display text-lg font-bold text-[var(--text-primary)]"
              >
                {editingQuest ? 'Chỉnh sửa nhiệm vụ' : 'Tạo nhiệm vụ mới'}
              </h2>
              <button
                type="button"
                onClick={() => setFormModalOpen(false)}
                aria-label="Đóng hộp thoại"
                className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] min-h-[38px] min-w-[38px] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="p-6 space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="quest-title-input"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Tên nhiệm vụ
                </label>
                <input
                  id="quest-title-input"
                  type="text"
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Ví dụ: Giải 5 bài toán tư duy hoặc chạy bộ 20 phút"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  autoFocus
                />
                {formError && (
                  <p className="text-xs text-[var(--danger)]">{formError}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[var(--text-secondary)]">
                  Danh mục
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {CATEGORIES.map((cat) => {
                    const active = categoryInput === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryInput(cat)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors min-h-[40px] ${
                          active
                            ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent-text)]'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[var(--text-secondary)]">
                  Độ khó & phần thưởng XP
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {DIFFICULTIES.map((diff) => {
                    const active = difficultyInput === diff;
                    const xp = DIFFICULTY_XP_MAP[diff];
                    return (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setDifficultyInput(diff)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors flex flex-col items-center justify-center gap-0.5 min-h-[52px] ${
                          active
                            ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent-text)]'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <span>{diff}</span>
                        <span className="font-mono-num text-[11px] opacity-85">
                          +{xp} XP
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setFormModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] border border-[var(--border-subtle)] transition-colors min-h-[40px]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] transition-colors min-h-[40px]"
                >
                  {editingQuest ? 'Lưu thay đổi' : 'Thêm nhiệm vụ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
