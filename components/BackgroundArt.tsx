export function BackgroundArt() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="background-art"
      src="/background-art.jpg"
      alt=""
      style={{
        position: "absolute",
        left: "50%",
        top: "48%",
        transform: "translate(-50%, -50%)",
        maxWidth: "720px",
        width: "55%",
        height: "auto",
        display: "block",
      }}
    />
  );
}
