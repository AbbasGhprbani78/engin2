export default function ImageView() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "calc(100vh - 69.6px)",
        overflow: "hidden",
      }}
    >
      <img
        src="/public/images/pm1.jpg"
        alt="Example"
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
}
