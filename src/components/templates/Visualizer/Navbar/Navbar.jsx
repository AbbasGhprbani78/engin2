import {
  ArrowDown,
  ArrowDown2,
  ArrowLeft2,
  ArrowSwapVertical,
  Calculator,
  Camera,
  Gallery,
  Home,
  Home2,
  More,
  Share,
} from "iconsax-react";

import { Link } from "react-router-dom";
import PickerMenu from "../../../modules/PickerMenu/PickerMenu";
import { useRef, useState } from "react";
import { useTranslation } from "../../../../hook/useTranslation";
import { uploadReadyEnvironmentImage } from "../../../../services/uploadReadyEnvironmentImage";
import imageCompression from "browser-image-compression";
import { useDialogStore } from "../../../../store/useDialogStore";
import { useCompareStore } from "../../../../store/useCompareStore";
export default function Navbar() {
  const { t, locale } = useTranslation();
  const [showPicker, setShowPicker] = useState(false);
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

  const pickerItems = [
    { label: t("Ready environments"), value: "preset", icon: Home },
    { label: t("Gallery"), value: "gallery", icon: Gallery },
    { label: t("Camera"), value: "camera", icon: Camera },
  ];
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center justify-between bg-white/75 backdrop-blur-sm w-[100%] xl:w-[95%] mx-auto md:rounded-b-[var(--radius-10)] px-5 py-3 z-4">
      <div className="flex items-center gap-1 cursor-pointer md:hidden">
        <More size="24" color="#000" className="rotate-270" />
        <span className="font-medium text-[15px]">{t("Menu")}</span>
      </div>
      <ul className="hidden md:flex items-center gap-7">
        <li className="relative">
          <div
            className="flex items-end gap-2 font-medium text-[12px] xl:text-[15px] cursor-pointer "
            onClick={() => setShowPicker((prev) => !prev)}
          >
            <Home2 size="20" color="#000" />
            {t("Change Environment")}
            <ArrowDown2 size="20" color="#000" />
          </div>
          <PickerMenu
            onChoice={handleChoice}
            items={pickerItems}
            top="34px"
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
      </ul>
      <Link
        to={"/"}
        className="flex items-center gap-1 font-medium text-[12px] xl:text-[15px] cursor-pointer"
      >
        {t("Back")}
        <ArrowLeft2
          size="20"
          color="#000"
          className={`${locale === "en" && "rotate-180"}`}
        />
      </Link>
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
    </div>
  );
}
