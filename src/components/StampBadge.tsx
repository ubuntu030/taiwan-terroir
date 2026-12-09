interface StampBadgeProps {
  text: string;
  color?: string;
  size?: 'sm' | 'md';
}

export function StampBadge({ text, color = 'var(--theme-accent)', size = 'md' }: StampBadgeProps) {
  const dims = size === 'sm' ? 'w-9 h-9 text-[11px]' : 'w-12 h-12 text-xs';
  const chars = Array.from(text).slice(0, 2);

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded border-2 font-serif-editorial font-bold tracking-[0.08em] select-none -rotate-3 ${dims}`}
      style={{
        borderColor: color,
        color,
        backgroundColor: 'color-mix(in srgb, var(--theme-surface) 88%, transparent)',
        boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 22%, transparent)`,
      }}
      aria-hidden="true"
    >
      <span className="flex flex-col items-center leading-[1.05]">
        <span>{chars[0]}</span>
        <span>{chars[1]}</span>
      </span>
    </div>
  );
}
