import {
  ArrowDown,
  ArrowDown2,
  ArrowLeft2,
  ArrowSwapVertical,
  Calculator,
  Home2,
  More,
  Share,
} from "iconsax-react";

import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center justify-between bg-white/75 backdrop-blur-sm w-[100%] xl:w-[95%] mx-auto md:rounded-b-[var(--radius-10)] px-5 py-3 z-4">
      <div className="flex items-center gap-1 cursor-pointer md:hidden">
        <More size="24" color="#000" className="rotate-270" />
        <span className="font-medium text-[15px]">منو</span>
      </div>
      <ul className="hidden md:flex items-center gap-7">
        <li className="flex items-end gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
          <Home2 size="20" color="#000" />
          تغییر محیط
          <ArrowDown2 size="20" color="#000" />
        </li>
        <li className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
          <ArrowSwapVertical size="20" color="#000" className="rotate-270" />
          مقایسه
        </li>
        <li className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
          <Calculator size="20" color="#000" />
          ماشین حساب
        </li>
        <li className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
          <ArrowDown size="20" color="#000" />
          ذخیره
        </li>
        <li className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
          <Share size="20" color="#000" />
          اشتراک گذاری
        </li>
      </ul>
      <Link
        to={"/"}
        className="flex items-center gap-1 font-medium text-[12px] xl:text-[15px] cursor-pointer"
      >
        بازگشت
        <ArrowLeft2 size="20" color="#000" />
      </Link>
    </div>
  );
}
