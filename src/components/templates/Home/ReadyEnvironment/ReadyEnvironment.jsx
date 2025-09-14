import Slider from "../../../modules/Slider/Slider";
import { SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import CircleBlur from "../../../modules/CircleBlur/CircleBlur";
export default function ReadyEnvironment() {
  return (
    <section className="  ">
      <div className="w-full pt-6">
        <Slider>
          {Array(7)
            .fill(0)
            .map((item, i) => (
              <SwiperSlide
                key={i}
                className="relative group overflow-hidden cursor-pointer"
              >
                <Link
                  to={"#"}
                  className="block rounded-[var(--radius-10)] overflow-hidden relative"
                >
                  <img
                    src="/public/images/envimg.jpg"
                    className="w-full h-full aspect-[3/1.7] object-cover"
                  />
                  <CircleBlur text="آشپزخانه" />
                </Link>
              </SwiperSlide>
            ))}
        </Slider>
      </div>
    </section>
  );
}
