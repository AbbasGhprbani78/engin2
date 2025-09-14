import { Image } from "iconsax-react";
import { useTranslation } from "../../../../hook/useTranslation";
import Button from "../../../modules/Button/Button";
export default function HeroBanner() {
  const { locale, t } = useTranslation();

  return (
    <section
      className="w-full relative"
      style={{ height: "calc(100vh - 60px)" }}
    >
      <img
        width={5760}
        height={2400}
        src={"/public/images/heroimg.jpg"}
        className="h-full w-full"
      />
      <div className="absolute top-1/2  -translate-y-1/2 w-full z-2 ">
        <div className="flex flex-col  px-5  md:px-8 lg:px-12 xl:px-17 items-start">
          <div className="w-max h-[90px] lg:h-[120px]">
            <img src="/public/images/logohero.png" className="w-full h-full" />
          </div>
          <h1
            className={` py-[1.3rem] lg:py-[2rem] text-[var(--color-2)] font-[500] w-1/2 text-justify title-banner ${
              locale === "fa" ? "font-fa" : "font-fa"
            }`}
          >
            دیگر حدس نزنید، با هوش مصنوعی با اطمینان انتخاب کنید. محصولات مجازی
            را به صورت آنی در خانه‌تان ببینید، لمس کنید و تجربه نمایید.
          </h1>
          <div className="relative">
            <Button
              text={t("Upload environment")}
              icon={Image}
              height={60}
              width={200}
              fontSize={"17px"}
              fonticon={25}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
