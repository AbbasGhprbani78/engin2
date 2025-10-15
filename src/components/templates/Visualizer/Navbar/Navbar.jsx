import {
  ArrowDown,
  ArrowDown2,
  ArrowLeft2,
  ArrowSwapVertical,
  Calculator,
  Camera,
  Gallery,
  Home2,
  InfoCircle,
  More,
  Refresh2,
  Share,
  ShoppingCart,
} from "iconsax-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import PickerMenu from "../../../modules/PickerMenu/PickerMenu";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "../../../../hook/useTranslation";
import { uploadReadyEnvironmentImage } from "../../../../services/uploadReadyEnvironmentImage";
import imageCompression from "browser-image-compression";
import { useDialogStore } from "../../../../store/useDialogStore";
import { useCompareStore } from "../../../../store/useCompareStore";
import Button from "../../../modules/Button/Button";
import { useRotateImage } from "../../../../hook/useRotateImage";
import useWindowWidth from "../../../../hook/useWindowWidth";
export default function Navbar() {
  const { t, locale } = useTranslation();
  const [showPicker, setShowPicker] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const galleryInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const setOpen = useDialogStore((state) => state.setOpen);
  const setContent = useDialogStore((state) => state.setContent);
  const toggleCompareMode = useCompareStore((state) => state.toggleCompareMode);

  const handleChoice = (choice) => {
    setShowPicker(false);
    if (choice === "gallery") {
      galleryInputRef.current?.click();
    }
    if (choice === "camera") {
      cameraInputRef.current?.click();
    }
    if (choice === "preset") {
      setOpen(true);
      setContent(3);
    }
  };

  const handleFileChange = async (e) => {
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      const options = {
        maxSizeMB: 5,
        maxWidthOrHeight: 2000,
        useWebWorker: true,
      };

      const compressedFile = await imageCompression(selectedFile, options);
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result;

        uploadReadyEnvironmentImage("img", base64);
      };
      reader.readAsDataURL(compressedFile);
    }
  };

  const isDesktop = useWindowWidth();
  const pickerItems = useMemo(() => {
    const baseItems = [
      { label: t("Ready environments"), value: "preset", icon: Home2 },
      { label: t("Gallery"), value: "gallery", icon: Gallery },
    ];

    if (isDesktop < 1025) {
      baseItems.push({ label: t("Camera"), value: "camera", icon: Camera });
    }

    return baseItems;
  }, [isDesktop, t]);
  return (
    <>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center justify-between bg-white/75 backdrop-blur-sm w-[95%]  lg:w-full xl:w-[95%] mx-auto rounded-b-[var(--radius-10)] px-5 py-3 z-4">
        <div
          className="flex items-center  cursor-pointer md:hidden"
          onClick={() => setShowMobileMenu((prev) => !prev)}
        >
          <More size="24" color="#000" className="rotate-270" />
          <span className="font-semibold text-[15px]">{t("Menu")}</span>
        </div>
        <ul className="hidden md:flex items-center gap-7">
          <li className="relative">
            <div
              className="flex items-end gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer "
              onClick={() => setShowPicker((prev) => !prev)}
            >
              <Home2 size="20" color="#000" />
              {t("Change Environment")}
              <ArrowDown2
                size="20"
                color="#000"
                className={`transition-transform duration-300 ${
                  showPicker
                    ? locale === "fa"
                      ? "rotate-180"
                      : "-rotate-180"
                    : "rotate-0"
                }`}
              />
            </div>
            <PickerMenu
              onChoice={handleChoice}
              items={pickerItems}
              top="45px"
              isShow={showPicker}
            />
          </li>
          <li
            className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer"
            onClick={toggleCompareMode}
          >
            <ArrowSwapVertical size="20" color="#000" className="rotate-270" />
            {t("Compare")}
          </li>
          <li className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
            <Calculator size="20" color="#000" />
            {t("Calculator")}
          </li>
          <li className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
            <ArrowDown size="20" color="#000" />
            {t("Save")}
          </li>
          <li className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
            <Share size="20" color="#000" />
            {t("Share")}
          </li>
          <li className="flex items-center gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer">
            <InfoCircle size="20" color="#000" />
            {t("Help")}
          </li>
        </ul>
        <div className="md:hidden">
          <Button
            text={t("Buy")}
            icon={ShoppingCart}
            height={36}
            fontSize={"14px"}
            fonticon={20}
            onClick={""}
          />
        </div>
        <Link
          to={"/"}
          className="flex items-center gap-1 font-semibold md:font-medium  text-[15px] cursor-pointer"
        >
          {t("Back")}
          <ArrowLeft2
            size="20"
            color="#000"
            className={`${locale === "en" && "rotate-180"}`}
          />
        </Link>

        <MenuMobile
          locale={locale}
          t={t}
          setShowPicker={setShowPicker}
          handleChoice={handleChoice}
          showPicker={showPicker}
          pickerItems={pickerItems}
          toggleCompareMode={toggleCompareMode}
          setShowMobileMenu={setShowMobileMenu}
          showMobileMenu={showMobileMenu}
        />
      </div>
      <input
        type="file"
        accept="image/*"
        ref={galleryInputRef}
        style={{ opacity: 0, position: "absolute", zIndex: -1 }}
        onChange={handleFileChange}
      />
      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={cameraInputRef}
        style={{ opacity: 0, position: "absolute", zIndex: -1 }}
        onChange={handleFileChange}
      />
    </>
  );
}

function MenuMobile({
  locale,
  t,
  setShowPicker,
  handleChoice,
  showPicker,
  pickerItems,
  toggleCompareMode,
  setShowMobileMenu,
  showMobileMenu,
}) {
  const { rotateImage } = useRotateImage();
  return (
    <AnimatePresence>
      {showMobileMenu && (
        <motion.div
          key="mobileMenu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="bg-white backdrop-blur-sm rounded-[var(--radius-10)] py-6 px-5 absolute right-0 top-[4.5rem] md:hidden shadow-lg"
        >
          <ul className="flex flex-col gap-y-5 min-w-[160px] relative">
            <li className="relative">
              <div
                className="flex items-end justify-between font-medium text-[14px] xl:text-[15px] cursor-pointer"
                onClick={() => setShowPicker((prev) => !prev)}
              >
                <div className="flex items-center gap-2">
                  <Home2 size="20" color="#000" />
                  {t("Change Environment")}
                </div>
                <ArrowLeft2
                  size="20"
                  color="#000"
                  className={`transition-transform duration-300 ${
                    showPicker
                      ? locale === "fa"
                        ? "rotate-90"
                        : "-rotate-90"
                      : "rotate-0"
                  }`}
                />
              </div>

              <div
                className={`absolute ${
                  locale === "fa" ? "right-[11.5rem]" : "left-[11.5rem]"
                } top-0 z-50`}
              >
                <PickerMenu
                  onChoice={(choice) => {
                    handleChoice(choice);
                    setShowMobileMenu(false);
                  }}
                  items={pickerItems}
                  top="0"
                  isShow={showPicker}
                />
              </div>
            </li>
            <li
              className="flex items-center gap-2 font-medium text-[14px] xl:text-[15px] cursor-pointer"
              onClick={() => {
                setShowMobileMenu(false);
                toggleCompareMode();
              }}
            >
              <ArrowSwapVertical
                size="20"
                color="#000"
                className="rotate-270"
              />
              {t("Compare")}
            </li>
            <li
              className="flex items-center gap-2 font-medium text-[14px] xl:text-[15px] cursor-pointer"
              onClick={() => {
                setShowMobileMenu(false);
                rotateImage();
              }}
            >
              <Refresh2 size="20" color="#000" />
              {t("Rotate")}
            </li>
            <li
              className="flex items-center gap-2 font-medium text-[14px] xl:text-[15px] cursor-pointer"
              onClick={() => setShowMobileMenu(false)}
            >
              <Calculator size="20" color="#000" />
              {t("Calculator")}
            </li>
            <li
              className="flex items-center gap-2 font-medium text-[14px] xl:text-[15px] cursor-pointer"
              onClick={() => setShowMobileMenu(false)}
            >
              <ArrowDown size="20" color="#000" />
              {t("Save")}
            </li>
            <li
              className="flex items-center gap-2 font-medium text-[14px] xl:text-[15px] cursor-pointer"
              onClick={() => setShowMobileMenu(false)}
            >
              <Share size="20" color="#000" />
              {t("Share")}
            </li>
            <li
              className="flex items-center gap-2 font-medium text-[14px] xl:text-[15px] cursor-pointer"
              onClick={() => setShowMobileMenu(false)}
            >
              <InfoCircle size="20" color="#000" />
              {t("Help")}
            </li>
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
