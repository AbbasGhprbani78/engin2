import { Camera, Gallery, Image } from "iconsax-react";
import { useTranslation } from "../../../../hook/useTranslation";
import Button from "../../../modules/Button/Button";
import { useRef, useState } from "react";
import useWindowWidth from "../../../../hook/useWindowWidth";

export default function HeroBanner() {
  const { t, locale } = useTranslation();
  const galleryInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const [showPicker, setShowPicker] = useState(false);
  const windowWidth = useWindowWidth();
  const isDesktop = windowWidth >= 1025;

  const handleButtonClick = () => {
    if (isDesktop) {
      galleryInputRef.current?.click();
    } else {
      setShowPicker((prev) => !prev);
    }
  };

  const handleChoice = (choice) => {
    setShowPicker(false);
    if (choice === "gallery") {
      galleryInputRef.current?.click();
    } else {
      cameraInputRef.current?.click();
    }
  };

  return (
    <section>
      <div className="hidden md:block w-full relative hero-section">
        <img
          width={5760}
          height={2400}
          src={"/images/heroimg.jpg"}
          className="h-full w-full object-cover aspect-[4/3] md:aspect-auto"
        />
        <div className="absolute top-1/2 -translate-y-1/2 w-full z-2">
          <div className="flex flex-col px-5 md:px-8 lg:px-12 xl:px-17 items-start">
            <div className="w-max h-[90px] lg:h-[120px]">
              <img src="/images/logohero.png" className="w-full h-full" />
            </div>
            <h1 className="py-[1.3rem] lg:py-[2rem] text-[var(--color-2)] font-[500] w-1/2 text-justify title-banner">
              دیگر حدس نزنید، با هوش مصنوعی با اطمینان انتخاب کنید. محصولات
              مجازی را به صورت آنی در خانه‌تان ببینید، لمس کنید و تجربه نمایید.
            </h1>
            <div className="relative">
              <Button
                text={t("Upload environment")}
                icon={Image}
                minWidth="200px"
                height={60}
                fontSize={"17px"}
                fonticon={25}
                onClick={handleButtonClick}
              />
              {showPicker && (
                <PickerMenu locale={locale} onChoice={handleChoice} />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-[1rem] md:hidden px-5 mt-7 gap-y-7">
        <img src="/images/logoblack.png" width={130} className="h-auto" />
        <h1 className="text font-medium">
          دیگر حدس نزنید، با هوش مصنوعی با اطمینان انتخاب کنید. محصولات مجازی را
          به صورت آنی در خانه‌تان ببینید، لمس کنید و تجربه نمایید.
        </h1>
        <div className="relative w-full">
          <Button
            text={t("Upload environment")}
            icon={Image}
            height={50}
            width={"100%"}
            fontSize={"14px"}
            fonticon={25}
            onClick={handleButtonClick}
          />
          {showPicker && <PickerMenu locale={locale} onChoice={handleChoice} />}
        </div>
      </div>

      <input
        type="file"
        accept="image/*"
        ref={galleryInputRef}
        style={{ display: "none" }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) console.log("Selected from gallery:", file);
        }}
      />
      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={cameraInputRef}
        style={{ display: "none" }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) console.log("Selected from camera:", file);
        }}
      />
    </section>
  );
}

function PickerMenu({ locale, onChoice }) {
  return (
    <div
      className="absolute top-[60px] w-[200px] z-2 bg-[#f2f2f2] rounded-[var(--radius-10)]"
      style={{
        left: locale === "fa" ? "0" : "100%",
      }}
    >
      <div className="flex flex-col">
        <button
          className="py-[15px] px-[22px] flex items-center justify-between font-semibold"
          onClick={() => onChoice("camera")}
        >
          دوربین
          <Camera size="24" color="#000" variant="bold" />
        </button>
        <button
          className="py-[15px] px-[22px] flex items-center justify-between font-semibold"
          onClick={() => onChoice("gallery")}
        >
          گالری
          <Gallery size="24" color="#000" variant="bold" />
        </button>
      </div>
    </div>
  );
}
