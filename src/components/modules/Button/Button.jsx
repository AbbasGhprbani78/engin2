import { useTranslation } from "../../../hook/useTranslation";

export default function Button({
  text = "",
  icon: IconComponent = null,
  minWidth = "auto",
  width = "",
  height = "",
  type = "button",
  onClick = () => {},
  disable = false,
  isLoading = false,
  color = "var(--color-2)",
  backgroundColor = "",
  radius = "10px",
  fontSize = "13px",
  fonticon = "20",
  border = "none",
}) {
  const { locale } = useTranslation();
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disable || isLoading}
      style={{
        backgroundColor: backgroundColor || "var(--color-1)",
        color: color || "var(--color-2)",
        minWidth: minWidth,
        width: width || "auto",
        height: height || "auto",
        borderRadius: radius,
        fontSize: fontSize,
        border: border,
      }}
      className={`flex items-center justify-center  px-4 py-2 font-semibold cursor-pointer ${
        locale === "fa" ? "font-fa" : "font-en"
      } btn-font`}
    >
      {isLoading ? (
        "Loading..."
      ) : (
        <div className="w-full flex items-center justify-center gap-2">
          {text && text}
          {IconComponent && <IconComponent size={fonticon} color={color} />}
        </div>
      )}
    </button>
  );
}
