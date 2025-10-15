import { Swiper } from "swiper/react";
import { Autoplay, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useTranslation } from "../../../hook/useTranslation";
export default function Slider({
  slidesPerView = 3.2,
  speed = 800,
  loop = true,
  spaceBetween = 20,
  children,
}) {
  const { locale } = useTranslation();
  return (
    <Swiper
      spaceBetween={spaceBetween}
      modules={[Autoplay, Mousewheel]}
      mousewheel={{ forceToAxis: true }}
      loop={loop}
      speed={speed}
      dir={locale}
      key={locale}
      slidesPerView={slidesPerView}
    >
      {children}
    </Swiper>
  );
}
