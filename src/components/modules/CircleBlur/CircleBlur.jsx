import { useState } from "react";
import { useTranslation } from "../../../hook/useTranslation";

export default function CircleBlur({
  text = "",
  fontSize = "1rem",
  defaultBottom = -20,
  defaultSide = -10,
  defaultTransform = { x: 1, y: 1 },
  color = "#fff",
  blur = "blur(10px)",
  bgColor = "rgba(255,255,255,0.1)",
}) {
  const { locale } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  const sideProperty = locale === "fa" ? "right" : "left";

  const defaultStyle = {
    width: "115px",
    height: "115px",
    bottom: `${defaultBottom}px`,
    [sideProperty]: `${defaultSide}px`,
    borderRadius: "70px",
    backgroundColor: bgColor,
    backdropFilter: blur,
  };

  const hoveredStyle = {
    width: "100%",
    height: "100%",
    bottom: 0,
    [sideProperty]: 0,
    borderRadius: "var(--radius-10)",
    backgroundColor: bgColor,
    backdropFilter: blur,
  };

  const getTransform = () => {
    if (isHovered) return "translate(0, 0)";
    const directionX =
      locale === "fa" ? -defaultTransform.x : defaultTransform.x;
    const directionY = -defaultTransform.y;
    return `translate(${directionX}px, ${directionY}px)`;
  };

  return (
    <div
      style={isHovered ? hoveredStyle : defaultStyle}
      className="absolute transition-all duration-400 ease-out overflow-hidden  flex justify-center items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <p
        style={{
          fontSize,
          transform: getTransform(),
          transition: "transform 0.4s ease-out",
          color: color,
        }}
        className="font-medium text-[var(--color-2)]"
      >
        {text}
      </p>
    </div>
  );
}
