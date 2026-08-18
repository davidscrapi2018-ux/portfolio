export function Contact() {
  return (
    <section
      id="contacto"
      className="flex flex-col gap-4 border-t border-[var(--color-border)] py-20"
    >
      <h2
        className="text-3xl font-semibold text-[var(--color-text)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Contacto
      </h2>
      <p className="max-w-[65ch] text-[var(--color-muted)]">
        ¿Tienes un proyecto en mente? Escríbeme.
      </p>
      <div className="flex flex-wrap gap-6 text-sm">
        <a
          href="mailto:davidscrapi2018@gmail.com"
          className="text-[var(--color-accent)] underline-offset-4 hover:underline"
        >
          davidscrapi2018@gmail.com
        </a>
        <a
          href="https://github.com/davidscrapi2018-ux"
          target="_blank"
          rel="noreferrer"
          className="text-[var(--color-accent)] underline-offset-4 hover:underline"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
