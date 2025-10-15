import { Layer, Grid1 } from "iconsax-react";
import { useTranslation } from "../../../hook/useTranslation";
export default function MainPoint({
  type,
  x,
  y,
  points,
  setPoints,
  showPoints,
}) {
  const allChecked = points
    .filter((p) => p.type === type)
    .every((p) => p.checked);

  const toggleAll = (e) => {
    e.stopPropagation();
    const updated = points.map((p) =>
      p.type === type
        ? { ...p, checked: !allChecked }
        : { ...p, checked: false }
    );
    setPoints(updated);
  };

  const { t } = useTranslation();
  return (
    <div
      onClick={toggleAll}
      className={`absolute flex items-center gap-1 px-2 py-1 rounded-lg shadow-md bg-white cursor-pointer transition-all duration-300 ${
        showPoints ? "opacity-100" : "opacity-0"
      }`}
      style={{
        top: y - 15,
        left: x + 15,
        backgroundColor: allChecked ? "#000" : "white",
        color: allChecked ? "white" : "#374151",
      }}
    >
      <span className={`text-sm ${allChecked ? " font-bold" : "text-black"}`}>
        {type === "floor" ? t("Floor") : t("Wall")}
      </span>
      {type === "floor" ? (
        <Layer
          size="18"
          color={allChecked ? "#fff" : "#000"}
          variant="Linear"
        />
      ) : (
        <Grid1
          size="18"
          color={allChecked ? "#fff" : "#000"}
          variant="Linear"
        />
      )}
    </div>
  );
}
