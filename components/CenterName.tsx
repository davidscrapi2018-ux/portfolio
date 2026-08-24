export function CenterName({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="center-name"
      style={{
        position: "absolute",
        left: "50%",
        top: "63%",
        transform: "translate(-50%, -50%)",
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "var(--color-accent-bright)",
        fontFamily: "var(--font-display), serif",
        fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
        animation: "nameGlow 3.4s ease-in-out infinite",
        zIndex: 2,
      }}
    >
      David
    </button>
  );
}
