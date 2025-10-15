import { LogoutCurve, ShoppingCart } from "iconsax-react";
import { useTranslation } from "../../hook/useTranslation";
import Button from "../modules/Button/Button";
import ProfileHeader from "./../ProfileHeader/ProfileHeader";
import { BASE_API } from "../../configs/baseUrl";
import { useHomedata } from "../../store/useHomedata";
import { Link } from "react-router-dom";
export default function Header() {
  const { t } = useTranslation();
  const { dataHome } = useHomedata();
  return (
    <header className="bg-[var(--color-1)] py-[.3rem] px-5  md:px-8 lg:px-12 xl:px-17 ">
      <nav className={`flex items-center justify-between h-[60px]`}>
        <Link className="block" to={"/"}>
          <img
            src={
              dataHome[0]?.logo
                ? `${BASE_API}${dataHome[0]?.logo}`
                : "/public/images/logoheader.png"
            }
            width={50}
            className="h-auto"
          />
        </Link>
        <div className="cursor-pointer md:hidden">
          <LogoutCurve size={25} color={"var(--color-2)"} />
        </div>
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
