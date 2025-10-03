import { InfoCircle } from "iconsax-react";
import { useDialogStore } from "../../../store/useDialogStore";

export default function ProductBox() {
  const setOpen = useDialogStore((state) => state.setOpen);
  return (
    <div className="flex flex-col items-center justify-center gap-1 cursor-pointer">
      <div className="relative rounded-[var(--radius-10)] overflow-hidden aspect-square">
        <InfoCircle
          size="20"
          color="#FFF"
          className="absolute top-1 right-1 cursor-pointer"
          onClick={() => setOpen(true)}
        />
        <img src="/public/images/product.jpg" alt="" className="object-cover" />
      </div>
      <span className="text-[13px] text-[var(--color-3)] font-medium">
        DFGR5844
      </span>
    </div>
  );
}
