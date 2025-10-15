import { Camera, Gallery, Image } from "iconsax-react";
import { useTranslation } from "../../../../hook/useTranslation";
import Button from "../../../modules/Button/Button";
import { useRef, useState } from "react";
import useWindowWidth from "../../../../hook/useWindowWidth";
import PickerMenu from "../../../modules/PickerMenu/PickerMenu";
import imageCompression from "browser-image-compression";
import { uploadReadyEnvironmentImage } from "../../../../services/uploadReadyEnvironmentImage";
import { useNavigate } from "react-router-dom";
import { useHomedata } from "../../../../store/useHomedata";
import { BASE_API } from "../../../../configs/baseUrl";
import Loading from "../../../modules/Loading/Loading";
export default function HeroBanner() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { dataHome } = useHomedata();
  const pickerItems = [
    { label: t("Camera"), value: "camera", icon: Camera },
    { label: t("Gallery"), value: "gallery", icon: Gallery },
  ];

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

  const handleFileChange = async (e) => {
    setLoading(true);
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      const options = {
        maxSizeMB: 5,
        maxWidthOrHeight: 2000,
        useWebWorker: true,
      };

      try {
        const compressedFile = await imageCompression(selectedFile, options);

        const reader = new FileReader();
        reader.onload = async () => {
          const base64 = reader.result;

          await uploadReadyEnvironmentImage("img", base64);

          navigate("/visualizer");
          setLoading(false);
        };
        reader.readAsDataURL(compressedFile);
      } catch (err) {
        console.error("Error:", err);
        setLoading(false);
      }
    } else {
      setLoading(false);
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
            {dataHome[0]?.logo && (
              <div className="w-[100px] h-auto">
                <img
                  src={`${BASE_API}${dataHome[0]?.logo}`}
                  className="w-full h-full"
                />
              </div>
            )}

            <h1 className="py-[1.3rem] lg:pb-[2rem] lg:pt-[1.5rem] text-[var(--color-2)] font-medium w-1/2 text-justify title-banner">
              {t("Sgcwastaevpiyhi")}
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

              <PickerMenu
                onChoice={handleChoice}
                items={pickerItems}
                isShow={showPicker}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-[1rem] md:hidden px-5 mt-7 gap-y-7">
        <img
          src={`${BASE_API}${dataHome[0]?.logo}`}
          width={130}
          className="h-auto"
        />
        <h1 className="text font-medium text-center">{t("Sgcwastaevpiyhi")}</h1>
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

          <PickerMenu
            onChoice={handleChoice}
            items={pickerItems}
            top="50px"
            isShow={showPicker}
            width="50%"
          />
        </div>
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
      {loading && <Loading />}
    </section>
  );
}
