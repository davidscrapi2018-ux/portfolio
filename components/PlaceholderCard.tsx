export function PlaceholderCard() {
  return (
    <div className="flex h-full min-h-[180px] flex-col items-start justify-center gap-2 rounded-md border border-dashed border-[var(--color-border)] p-6 text-[var(--color-muted)]">
      <span
        className="text-xs uppercase tracking-widest"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        Próximamente
      </span>
      <p className="text-sm">Un nuevo proyecto llegará a este espacio.</p>
    </div>
  );
}
