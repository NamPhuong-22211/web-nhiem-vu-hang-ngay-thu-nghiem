import { Check, ShieldCheck, X } from 'lucide-react';
import { CHARACTERS } from '../data/defaults';
import { Character } from '../types/game';
import { CharacterAvatar } from './CharacterAvatar';

interface CharacterModalProps {
  character: Character | null;
  activeCharacterId: string;
  onSelectCharacter: (characterId: string) => void;
  onInspectAnother: (character: Character) => void;
  onClose: () => void;
}

export function CharacterModal({
  character,
  activeCharacterId,
  onSelectCharacter,
  onInspectAnother,
  onClose,
}: CharacterModalProps) {
  if (!character) return null;

  const isSelected = character.id === activeCharacterId;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="character-modal-title"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-modal)] overflow-hidden theme-transition">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-[var(--text-muted)]">
            Hồ sơ nhân vật RPG
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hồ sơ nhân vật"
            className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] min-h-[38px] min-w-[38px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Thanh chọn nhanh giữa 4 nhân vật trong modal */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            role="tablist"
            aria-label="Danh sách 4 nhân vật"
          >
            {CHARACTERS.map((item) => {
              const viewing = item.id === character.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onInspectAnother(item)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium text-left border transition-colors truncate ${
                    viewing
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent-text)]'
                      : 'bg-[var(--bg-canvas)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Nội dung chi tiết nhân vật */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <CharacterAvatar
              character={character}
              size="xl"
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl mx-auto sm:mx-0"
            />

            <div className="flex-1 min-w-0 space-y-4">
              <div>
                <div className="text-xs font-medium text-[var(--accent-text)]">
                  {character.title} · {character.archetype}
                </div>
                <h2
                  id="character-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]"
                >
                  {character.name}
                </h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {character.personality}
                </p>
              </div>

              {/* Nội tại đặc trưng */}
              <div className="pt-3 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  <ShieldCheck className="w-4 h-4 text-[var(--accent-text)] shrink-0" />
                  <span>Nội tại: {character.passiveName}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                  {character.passiveDescription}
                </p>
              </div>

              {/* Chỉ số nhân vật */}
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  Chỉ số nền tảng
                </div>
                <div className="space-y-2">
                  {character.stats.map((stat) => (
                    <div key={stat.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[var(--text-secondary)]">
                          {stat.label}
                        </span>
                        <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                          {stat.value}/100
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                          style={{ width: `${stat.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] border border-[var(--border-subtle)] transition-colors min-h-[40px]"
          >
            Đóng
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectCharacter(character.id);
              onClose();
            }}
            disabled={isSelected}
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-colors min-h-[40px] ${
              isSelected
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] cursor-default'
                : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4 shrink-0" />
                <span>Đang đồng hành</span>
              </>
            ) : (
              <span>Chọn nhân vật này</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
