import Slider from "../../../modules/Slider/Slider";
import { SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import CircleBlur from "../../../modules/CircleBlur/CircleBlur";

export default function ReadyEnvironment() {
  return (
    <section className="mt-[1.8rem] md:mt-0">
      <div className=" hidden md:block w-full pt-6">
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

      <div className="pre-made-grid md:hidden">
        <div className="md:hidden">
          <div className="h-auto">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-2.5">
                <PreMadeImage size={1} title={"آشپزخانه"} />
                <PreMadeImage size={1.28} title={"اتاق خواب"} />
                <PreMadeImage size={1.6} title={"آشپزخانه"} />
              </div>

              <div className="flex flex-col gap-2.5">
                <PreMadeImage number={3} title="پذیرایی" size={1.6} />
                <PreMadeImage number={8} title="نشمین" size={1.28} />
                <PreMadeImage number={5} title="پذیرایی" size={1} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PreMadeImage({ size, title }) {
  return (
    <div
      className="bg-cover bg-center w-auto rounded-[var(--radius-10)] overflow-hidden relative"
      style={{
        height: `${size * 124}px`,
      }}
    >
      <img
        src="/public/images/envimg.jpg"
        className="object-cover h-full w-full"
      />
      <CircleBlur
        text={title}
        fontSize="12px"
        defaultBottom={-40}
        defaultSide={-20}
        defaultTransform={{ x: 7, y: 13 }}
        color="#000"
        blur="blur(4px)"
        bgColor="rgba(255,255,255,0.7)"
      />
    </div>
  );
}
