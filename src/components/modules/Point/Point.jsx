import MainPoint from "../MainPoint/MainPoint";
import { Add } from "iconsax-react";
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
        className={`
        absolute flex items-center justify-center
        transition-all duration-200
        cursor-pointer
      `}
        style={{
          top: y - 20,
          left: x - 20,
          width: 25,
          height: 25,
          borderRadius: "50%",
          backgroundColor: isChecked ? "#000" : "#fff",
        }}
      >
        <Add size="20" color={isChecked ? "#fff" : "#000"} />
      </div>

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
