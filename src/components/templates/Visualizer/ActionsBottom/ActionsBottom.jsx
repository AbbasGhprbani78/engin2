import {
  Refresh2,
  SearchZoomIn,
  SearchZoomOut1,
  ShoppingCart,
  Trash,
} from "iconsax-react";
import Button from "../../../modules/Button/Button";
export default function ActionsBottom() {
  return (
    <>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-white hidden md:flex items-center justify-between xl:justify-start xl:gap-12 w-full xl:w-max px-6 xl:px-8 py-2 xl:rounded-t-[var(--radius-20)] z-4 ">
        <div className="flex flex-col items-start justify-start gap-1 font-semibold text-[15px]">
          <span>SDF45DD45XVکاشی مرمر</span>
          <span>100*100</span>
        </div>
        <Button
          text="افزودن به سبد خرید"
          icon={ShoppingCart}
          height={36}
          fontSize={"14px"}
          fonticon={20}
          onClick={""}
        />
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-4">
            <SearchZoomIn size="24" color="#000" className="cursor-pointer" />
            <SearchZoomOut1 size="24" color="#000" className="cursor-pointer" />
          </div>
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="font-medium text-[15px]">چرخش</span>
            <Refresh2 size="24" color="#000" />
          </div>
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="font-medium text-[15px]">حذف</span>
            <Trash size="24" color="#000" />
          </div>
        </div>
      </div>
      <div className="md:hidden">1</div>
    </>
  );
}
