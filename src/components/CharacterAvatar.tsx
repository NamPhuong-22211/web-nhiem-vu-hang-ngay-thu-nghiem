import { useState } from 'react';
import { BookOpen, Compass, Hourglass, Shield } from 'lucide-react';
import { Character } from '../types/game';

interface CharacterAvatarProps {
  character: Character;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'card';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CharacterAvatarProps['size']>, string> = {
  xs: 'w-8 h-8 rounded-lg',
  sm: 'w-10 h-10 rounded-lg',
  md: 'w-16 h-16 rounded-xl',
  lg: 'w-24 h-24 rounded-2xl',
  xl: 'w-36 h-36 rounded-2xl',
  card: 'w-full aspect-square rounded-xl',
};

function FallbackGlyph({ characterId }: { characterId: string }) {
  const iconClass = 'w-1/2 h-1/2 text-white';
  switch (characterId) {
    case 'scholar':
      return <BookOpen className={iconClass} />;
    case 'warrior':
      return <Shield className={iconClass} />;
    case 'explorer':
      return <Compass className={iconClass} />;
    default:
      return <Hourglass className={iconClass} />;
  }
}

export function CharacterAvatar({
  character,
  size = 'md',
  className = '',
}: CharacterAvatarProps) {
  const [imgError, setImgError] = useState(false);
  const isMini = size === 'xs' || size === 'sm';

  return (
    <div
      className={`relative overflow-hidden shrink-0 border border-[var(--border-subtle)] bg-white ${SIZE_CLASSES[size]} ${className}`}
    >
      {!imgError ? (
        <img
          src={character.portraitUrl}
          alt={`Nhân vật Chibi ${character.name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full ${
            isMini ? 'object-cover object-top scale-110' : 'object-contain p-1.5'
          }`}
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${character.accentHex}, #1e293b)`,
          }}
        >
          <FallbackGlyph characterId={character.id} />
        </div>
      )}
    </div>
  );
}
