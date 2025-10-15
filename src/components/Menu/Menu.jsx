import {
  BookSaved,
  Global,
  Home2,
  LogoutCurve,
  Profile2User,
} from "iconsax-react";
import { useTranslation } from "../../hook/useTranslation";
import { NavLink, useLocation } from "react-router-dom";

export default function Menu() {
  const { t } = useTranslation();
  const location = useLocation();

  const menuItems = [
    { id: "home", path: "/fa/", icon: Home2 },
    { id: "book", path: "#", icon: BookSaved },
    { id: "global", path: "#", icon: Global },
    { id: "profile", path: "#", icon: Profile2User },
    { id: "team", path: "#", icon: Profile2User },
  ];

  return (
    <>
      <div className="hidden lg:flex flex-col fixed z-4 top-1/2 end-[-2px] px-5 -translate-y-1/2 bg-[var(--color-1)] rounded-tr-[20px] rounded-br-[20px] gap-y-10 py-8">
        {menuItems.map(({ id, path, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <NavLink
              key={id}
              to={path}
              className={`cursor-pointer transition-all duration-200 ${
                isActive ? "scale-110" : "opacity-70"
              }`}
            >
              <Icon
                size={25}
                color={isActive ? "var(--color-active)" : "var(--color-2)"}
              />
            </NavLink>
          );
        })}
        <div className="cursor-pointer">
          <LogoutCurve size={25} color={"var(--color-2)"} />
        </div>
      </div>

      <div
        dir="ltr"
        className="flex items-center justify-between fixed bottom-0 left-0 right-0 lg:hidden bg-[var(--color-1)] z-10 px-5 py-4"
      >
        {menuItems.map(({ id, path, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <NavLink
              key={id}
              to={path}
              className={`cursor-pointer transition-all duration-200 ${
                isActive ? "scale-110" : "opacity-70"
              }`}
            >
              <Icon
                size={25}
                color={isActive ? "var(--color-active)" : "var(--color-2)"}
              />
            </NavLink>
          );
        })}
      </div>
    </>
  );
}
