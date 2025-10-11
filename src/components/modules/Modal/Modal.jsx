import { CloseCircle } from "iconsax-react";
import { useDialogStore } from "../../../store/useDialogStore";

export default function Modal({
  children,
  icon: IconComponent = null,
  fonticon = "24",
  color = "#000",
  text = "",
  title = "",
}) {
  const { open, setOpen } = useDialogStore();
  return (
    <div
      className={`absolute inset-0 z-3 flex justify-center items-center transition-opacity duration-300 
    ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
    >
      <div className="bg-white/75 backdrop-blur-sm rounded-[var(--radius-20)] px-6 py-4 ">
        <div className="flex items-center justify-between border-b border-white pb-2">
          <div className="flex items-center gap-2">
            {IconComponent && <IconComponent size={fonticon} color={color} />}
            <span className="font-medium text-[15px]">{title}</span>
          </div>
          <CloseCircle
            size="24"
            color="#000"
            className="cursor-pointer"
            onClick={() => setOpen(false)}
          />
        </div>
        {children}
      </div>
    </div>
  );
}
