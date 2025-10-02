import { ShoppingCart } from "iconsax-react";
import { useTranslation } from "../../hook/useTranslation";
import Button from "../modules/Button/Button";
import ProfileHeader from "./../ProfileHeader/ProfileHeader";
export default function Header() {
  const { t, locale } = useTranslation();
  return (
    <header className="bg-[var(--color-1)] py-[.3rem] px-5  md:px-8 lg:px-12 xl:px-17 ">
      <nav
        className={`flex items-center ${
          locale === "fa" && "justify-end"
        } md:justify-between h-[60px]`}
      >
        <img src="/public/images/logoheader.png" />
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Button
              icon={ShoppingCart}
              onClick={""}
              backgroundColor="var(--color-2)"
              color="var(--color-1)"
            />
            <Button
              text={`${t("Login")}/ ${t("SignUp")}`}
              onClick={""}
              backgroundColor="var(--color-2)"
              color="var(--color-1)"
            />
          </div>
          <ProfileHeader />
        </div>
      </nav>
    </header>
  );
}
