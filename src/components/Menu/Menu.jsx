import {
  BookSaved,
  Global,
  Home,
  LogoutCurve,
  Profile2User,
  ShoppingCart,
} from "iconsax-react";
export default function Menu() {
  return (
    <>
      <div className="hidden lg:flex flex-col fixed z-4 top-1/2 end-[-2px] px-5 -translate-y-1/2 bg-[var(--color-1)] rounded-tl-0 rounded-tr-[20px] rounded-br-[20px] rounded-bl-0 gap-y-10 py-8">
        <div className="cursor-pointer">
          <Home size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <BookSaved size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <Global size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <Profile2User size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <Profile2User size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <LogoutCurve size={25} color={"var(--color-2)"} />
        </div>
      </div>
      <div
        dir="ltr"
        className="flex items-center justify-between fixed bottom-0 left-0 right-0 lg:hidden bg-[var(--color-1)] z-10 px-5 py-4"
      >
        <div className="cursor-pointer">
          <Home size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <BookSaved size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <Global size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <Profile2User size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <Profile2User size={25} color={"var(--color-2)"} />
        </div>
        <div className="cursor-pointer">
          <LogoutCurve size={25} color={"var(--color-2)"} />
        </div>
      </div>
    </>
  );
}

// SearchZoomIn,
//   SearchZoomOut1,
