import { InfoCircle } from "iconsax-react";
import { useDialogStore } from "../../../store/useDialogStore";
import { useInfoProduct } from "../../../store/useInfoProduct";

export default function ProductBox({ item, onClick, showInfo = false }) {
  const setOpen = useDialogStore((state) => state.setOpen);
  const setContent = useDialogStore((state) => state.setContent);
  const setInfoProduct = useInfoProduct((state) => state.setInfoProduct);

  return (
    <div
      className="flex flex-col items-center justify-start gap-2 cursor-pointer w-full"
      onClick={() => {
        onClick();
        setInfoProduct(item);
      }}
    >
      <div className="relative w-full rounded-[var(--radius-10)] overflow-hidden aspect-square">
        {showInfo && (
          <InfoCircle
            size="20"
            color="#FFF"
            className="absolute top-1 right-1 cursor-pointer"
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
      </div>
      <span className="text-[13px] text-[var(--color-3)] font-medium text-center">
        {item?.name}
      </span>
    </div>
  );
}
