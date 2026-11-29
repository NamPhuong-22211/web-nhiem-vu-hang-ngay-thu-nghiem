interface BrandLogoProps {
  showSubtitle?: boolean;
  compact?: boolean;
}

export function BrandLogo({
  showSubtitle = false,
  compact = false,
}: BrandLogoProps) {
  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill="var(--accent)"
        />
        <path
          d="M18 6.5L26.5 10.2V17.4C26.5 22.8 22.9 27.6 18 29.5C13.1 27.6 9.5 22.8 9.5 17.4V10.2L18 6.5Z"
          fill="var(--accent-fg)"
          fillOpacity="0.18"
          stroke="var(--accent-fg)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M18 11.5L19.65 15.25L23.6 15.75L20.65 18.45L21.45 22.35L18 20.35L14.55 22.35L15.35 18.45L12.4 15.75L16.35 15.25L18 11.5Z"
          fill="var(--accent-fg)"
        />
      </svg>

      <div className="leading-tight min-w-0">
        <div
          className={`font-display font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap ${
            compact ? 'text-sm' : 'text-base'
          }`}
        >
          QuestNote
        </div>
        {showSubtitle && (
          <div className="text-[11px] font-medium text-[var(--text-muted)] whitespace-nowrap">
            Học Viện Tự Học
          </div>
        )}
      </div>
    </div>
  );
}
