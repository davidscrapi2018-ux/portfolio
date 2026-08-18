export function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-[70vh] flex-col justify-center gap-4 py-20"
    >
      <span
        className="text-sm uppercase tracking-widest text-[var(--color-accent)]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        Portfolio
      </span>
      <h1
        className="text-5xl font-semibold text-[var(--color-text)] sm:text-6xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        David
      </h1>
      <p className="max-w-[65ch] text-lg leading-relaxed text-[var(--color-muted)]">
        Construyo aplicaciones web y herramientas a medida, de extremo a
        extremo: desde la idea hasta el despliegue.
      </p>
    </section>
  );
}
