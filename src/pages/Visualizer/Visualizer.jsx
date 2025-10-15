import Modal from "../../components/modules/Modal/Modal";
import ActionsBottom from "../../components/templates/Visualizer/ActionsBottom/ActionsBottom";
import ImageView from "../../components/templates/Visualizer/ImageView/ImageView";
import Navbar from "../../components/templates/Visualizer/Navbar/Navbar";
import VisualizerSideBar from "../../components/templates/Visualizer/VisualizerSideBar/VisualizerSideBar";
import { Element2, InfoCircle } from "iconsax-react";
import { useTranslation } from "../../hook/useTranslation";
import { useDialogStore } from "../../store/useDialogStore";
import { readyEnvironmentImages } from "../../dataEnvironment";
import { uploadReadyEnvironmentImage } from "../../services/uploadReadyEnvironmentImage";
import EnviromentImage from "../../components/modules/EnviromentImage/EnviromentImage";
import { useInfoProduct } from "../../store/useInfoProduct";
import { useState } from "react";
import Loading from "../../components/modules/Loading/Loading";
export default function Visualizer() {
  const { t, locale } = useTranslation();
  const { content } = useDialogStore();
  const { infoProduct } = useInfoProduct();
  const [loading, setLoading] = useState(false);
  const openMenu = useInfoProduct((state) => state.openMenu);
  const setOpenMenu = useInfoProduct((state) => state.setOpenMenu);

  return (
    <div
      className="container-visualizer"
      style={{ height: "calc(100vh - 69.6px)" }}
    >
      <div className={` lg:h-full side-bar ${openMenu ? "open" : "closed"}`}>
        <VisualizerSideBar setOpenMenu={setOpenMenu} openMenu={openMenu} />
      </div>
      <div className="h-full relative bg-[var(--color-4)] content-view overflow-hidden">
        <Navbar />
        <ActionsBottom />
        <ImageView />
        <Modal icon={getModalIcon(content)} title={getModalTitle(content, t)}>
          {GetModalContent(content, infoProduct, locale, t, setLoading)}
        </Modal>
      </div>
      {loading && <Loading />}
    </div>
  );
}

const getModalTitle = (content, t) => {
  switch (content) {
    case 1:
      return t("Texture Details");
    case 2:
      return t("Texture Details");
    case 3:
      return t("Ready environments");
    case 4:
      return t("Other Content Title");

    default:
      return t("Default Title");
  }
};

const GetModalContent = (content, infoProduct, locale, t, setLoading) => {
  const selectEnvironmentHandler = async (number) => {
    try {
      setLoading(true);

      await uploadReadyEnvironmentImage("default_img", `pic-${number}`);
    } catch (error) {
      console.error("Error changing environment:", error);
    } finally {
      setLoading(false);
    }
  };
  const { setOpen } = useDialogStore();
  switch (content) {
    case 1:
      return <div className="">مدل 1</div>;
    case 2:
      return (
        <div className="flex flex-col md:flex-row items-center md:items-stretch justify-between gap-3 pt-4 w-[80vw] sm:w-[60vw] md:w-[55vw] lg:min-w-[508px] xl:min-w-auto xl:max-w-[520px] xl:w-[30vw]">
          <div className="flex flex-col gap-5 w-full md:w-1/2 order-2 md:order-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{t("Brand")} :</span>
              <span className="font-medium">
                {locale === "fa" ? infoProduct?.fac : infoProduct?.fac_en}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-semibold">{t("Name")}:</span>
              <span className="font-medium">{infoProduct?.name}</span>
            </div>

            {infoProduct?.featur_value?.mortar_color?.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="font-semibold">{t("Color")}:</span>
                {infoProduct?.featur_value?.mortar_color.map((item, i) => (
                  <span
                    className="font-medium w-[22px] h-[22px] rounded-full overflow-hidden"
                    key={i}
                    style={{ background: item }}
                  ></span>
                ))}
              </div>
            )}

            {infoProduct?.featur_value?.size?.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="font-semibold">{t("Size")}:</span>
                {infoProduct?.featur_value?.size.map((item, i) => (
                  <span className="font-medium" key={i}>
                    {item}
                  </span>
                ))}
              </div>
            )}
            {infoProduct?.featur_value?.usage?.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="font-semibold">{t("Usage")}:</span>
                {infoProduct?.featur_value?.usage?.map((item, i) => (
                  <span className="font-medium" key={i}>
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="w-1/2 order-1 md:order-2">
            <img
              src={infoProduct?.ticon}
              className="object-cover w-full h-full rounded-[var(--radius-10)]"
            />
          </div>
        </div>
      );

    case 3:
      return (
        <div className="md:w-[70vw] lg:w-[40vw] h-[50vh] overflow-hidden ">
          <div className="flex flex-wrap -mx-1 h-full overflow-y-auto hide-scrollbar">
            {readyEnvironmentImages.map((item) => (
              <div key={item.id} className="w-full md:w-1/2 px-1 mb-2">
                <EnviromentImage
                  item={item}
                  onSelect={() => {
                    setOpen(false);
                    selectEnvironmentHandler(item.id);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      );
    case 4:
      return <div>مدال4</div>;

    default:
      return <div>محتوای پیش‌فرض</div>;
  }
};

const getModalIcon = (content) => {
  switch (content) {
    case 1:
      return null;
    case 2:
      return InfoCircle;
    case 3:
      return Element2;
    case 4:
      return null;
  }
};

{
  /* <div className="flex items-center gap-2">
              <span className="font-semibold">مدل:</span>
              <span className="font-medium">DFGF54SDC</span>
            </div> */
}

{
  /* <div className="grid grid-cols-2 [grid-template-rows:55.3px_55.3px_55.3px_70px]  gap-2 w-1/2">
          
            <div className="col-span-2 row-span-3 rounded-[var(--radius-10)] overflow-hidden">
              <img
                src="/images/product.jpg"
                className="object-cover w-full h-full"
              />
            </div>

            <div className="rounded-[var(--radius-10)] overflow-hidden">
              <img
                src="/images/product.jpg"
                className="object-cover w-full h-full"
              />
            </div>

            <div className="rounded-[var(--radius-10)] overflow-hidden">
              <img
                src="/images/product.jpg"
                className="object-cover w-full h-full"
              />
            </div>
          </div> */
}
