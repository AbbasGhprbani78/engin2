import { InfoCircle, TickCircle } from "iconsax-react";
import { useDialogStore } from "../../../store/useDialogStore";
import { useInfoProduct } from "../../../store/useInfoProduct";

export default function ProductBox({
  item,
  onClick,
  isActive,
  showInfo = false,
}) {
  const setOpen = useDialogStore((state) => state.setOpen);
  const setContent = useDialogStore((state) => state.setContent);
  const setInfoProduct = useInfoProduct((state) => state.setInfoProduct);
  const setShowMenuMobileTop = useInfoProduct(
    (state) => state.setShowMenuMobileTop
  );

  return (
    <div
      className="flex flex-col items-center justify-start gap-2 cursor-pointer w-full"
      onClick={() => {
        onClick();
        setInfoProduct(item);
        setShowMenuMobileTop(false);
      }}
    >
      <div className="relative w-full rounded-[var(--radius-10)] overflow-hidden aspect-square">
        {showInfo && (
          <InfoCircle
            size="20"
            color="#FFF"
            className="absolute top-1 right-1 cursor-pointer z-3"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
              setContent(2);
              setInfoProduct(item);
            }}
          />
        )}
        <img
          src={item?.ticon}
          alt={item?.name}
          className="w-full h-full object-cover"
        />
        {isActive && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <TickCircle size="48" color="#FFF" />
          </div>
        )}
      </div>
      <span className="text-[13px] text-[var(--color-3)] font-medium text-center">
        {item?.name}
      </span>
    </div>
  );
}
