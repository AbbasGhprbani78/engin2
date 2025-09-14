import { useState } from "react";
import { useTranslation } from "../../../hook/useTranslation";

export default function CircleBlur({ text = "" }) {
  const { locale } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`
        absolute 
        transition-all duration-400 ease-out 
        overflow-hidden
        ${locale === "fa" ? "font-fa" : "font-en"}
        ${
          isHovered
            ? "w-full h-full bottom-0 right-0 rounded-[var(--radius-10)]"
            : "w-[115px] h-[115px] -bottom-5 -right-2.5 rounded-[70px]"
        }
        bg-white/10 backdrop-blur-md
        flex justify-center items-center
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <p
        className={`
            
          font-medium text-[var(--color-2)]
          transition-transform duration-400 ease-out
          ${
            isHovered
              ? "translate-x-0 translate-y-0 text-[1.1rem]"
              : "-translate-x-1 -translate-y-1"
          }
        `}
      >
        آشپزخانه
      </p>
    </div>
  );
}
