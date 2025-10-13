import {
  ArrowUp2,
  Refresh2,
  SearchZoomIn,
  SearchZoomOut1,
  ShoppingCart,
  Trash,
} from "iconsax-react";
import Button from "../../../modules/Button/Button";
import { useTranslation } from "../../../../hook/useTranslation";
import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInfoProduct } from "../../../../store/useInfoProduct";
import { useZoomStore } from "../../../../store/useZoomStore";
import { useRotateImage } from "../../../../hook/useRotateImage";
export default function ActionsBottom() {
  const { t } = useTranslation();
  const [isUp, setIsUp] = useState(false);
  const controls = useAnimation();
  const { infoProduct } = useInfoProduct();
  const { zoomIn, zoomOut } = useZoomStore();
  const handleToggle = () => {
    setIsUp((prev) => !prev);
  };

  const { rotateImage } = useRotateImage();

  useEffect(() => {
    if (!isUp) {
      controls.start({
        rotate: [0, -10, 10, -10, 10, 0],
        scale: [1, 1.2, 1.4, 1.2, 1],
        transition: {
          repeat: Infinity,
          duration: 1,
          ease: "easeInOut",
        },
      });
    } else {
      controls.start({
        rotate: 0,
        scale: 1,
        transition: { duration: 0.2 },
      });
    }
  }, [isUp, controls]);

  return (
    <motion.div
      className="hidden absolute left-1/2 -translate-x-1/2 bg-white md:flex flex-col items-center xl:rounded-t-[var(--radius-20)] z-7 "
      animate={{ bottom: isUp ? 0 : -54 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="relative cursor-pointer z-10" onClick={handleToggle}>
        <motion.span
          className="
        absolute top-[-22px]
        bg-white
        flex items-center justify-center
        w-[50px] h-[30px]
        rounded-t-[20px] rounded-b-none
        
      "
          animate={controls}
        >
          <ArrowUp2 size="22" color="#000" className="pb-[2px]" />
        </motion.span>
      </div>

      <div className="flex items-center justify-between xl:justify-start xl:gap-12 w-full xl:w-max px-6 xl:px-8 py-2">
        <div className="flex flex-col items-start justify-start gap-1 font-semibold text-[15px]">
          <span>{infoProduct?.name}</span>
        </div>
        <Button
          text={t("Add to Cart")}
          icon={ShoppingCart}
          height={36}
          fontSize={"14px"}
          fonticon={20}
          onClick={""}
        />
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-4">
            <SearchZoomIn
              size="24"
              color="#000"
              className="cursor-pointer"
              onClick={() => zoomIn && zoomIn()}
            />
            <SearchZoomOut1
              size="24"
              color="#000"
              className="cursor-pointer"
              onClick={() => zoomOut && zoomOut()}
            />
          </div>
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={rotateImage}
          >
            <span className="font-medium text-[15px]">{t("Rotate")}</span>
            <Refresh2 size="24" color="#000" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

{
  /* <div className="flex items-center gap-2 cursor-pointer">
            <span className="font-medium text-[15px]">{t("Delete")}</span>
            <Trash size="24" color="#000" />
          </div> */
}
// infoProduct?.featur_value?.arrangement?.[0] ||
// infoProduct?.featur_value?.arrangement?.[0] ||
