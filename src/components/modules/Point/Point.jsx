import MainPoint from "../MainPoint/MainPoint";
export default function Point({
  point,
  width,
  height,
  imageSize,
  showPoints,
  points,
  setPoints,
}) {
  const x = (point.latitude.x * width) / imageSize.width;
  const y = (point.latitude.y * height) / imageSize.height;

  const isMain = point.id === 0 || point.id === 1;
  const isChecked = point.checked;

  const handleClick = (e) => {
    e.stopPropagation();

    const updated = points.map((p) => {
      if (p.id === point.id) {
        return { ...p, checked: !p.checked };
      } else if (p.type !== point.type) {
        return { ...p, checked: false };
      }
      return p;
    });

    setPoints(updated);
  };

  return (
    <>
      <div
        onClick={handleClick}
        className={`absolute transition-all duration-200 ${
          showPoints ? "opacity-100" : "opacity-0"
        }`}
        style={{
          top: y - 10,
          left: x - 10,
          width: 20,
          height: 20,
          borderRadius: "50%",
          border: "2px solid #000",
          backgroundColor: isChecked ? "#000" : "white",
          cursor: "pointer",
        }}
      ></div>

      {isMain && (
        <MainPoint
          type={point.type}
          x={x}
          y={y}
          points={points}
          setPoints={setPoints}
          showPoints={showPoints}
        />
      )}
    </>
  );
}
