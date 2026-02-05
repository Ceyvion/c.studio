export default function ScrollIndicator() {
  return (
    <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
      <div className="flex items-center gap-3 rounded-full border border-border bg-[color:color-mix(in_oklab,var(--background)_78%,transparent)] px-4 py-2 shadow-sm backdrop-blur-md">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          Scroll for more
        </span>
        <span
          aria-hidden
          className="relative h-4 w-[2px] overflow-hidden rounded-full bg-border"
        >
          <span
            data-testid="scroll-indicator-pulse"
            className="absolute inset-x-0 top-0 h-2 bg-foreground motion-safe:animate-[scrollpulse_1.4s_var(--ease-out-expo)_infinite] motion-reduce:top-1 motion-reduce:h-1"
          />
        </span>
      </div>
    </div>
  );
}
