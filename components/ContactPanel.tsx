import { contact } from "@/data/contact";

export function ContactPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <>
      <div
        onClick={onClose}
        style={{ position: "absolute", inset: 0, zIndex: 3 }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "75%",
          transform: "translateX(-50%)",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          padding: "1rem 1.5rem",
          borderRadius: "8px",
          border: "1px solid var(--color-accent-glow)",
          background: "rgba(3, 7, 14, 0.92)",
          boxShadow: "0 0 20px var(--color-accent-glow)",
        }}
      >
        <a href={`mailto:${contact.email}`} style={{ color: "var(--color-accent)" }}>
          {contact.email}
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noreferrer"
          style={{ color: "var(--color-accent)" }}
        >
          GitHub
        </a>
        {contact.vercel && (
          <a
            href={contact.vercel}
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--color-accent)" }}
          >
            Vercel
          </a>
        )}
      </div>
    </>
  );
}
