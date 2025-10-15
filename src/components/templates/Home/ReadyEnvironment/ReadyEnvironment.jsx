import Slider from "../../../modules/Slider/Slider";
import { SwiperSlide } from "swiper/react";
import CircleBlur from "../../../modules/CircleBlur/CircleBlur";
import { useNavigate } from "react-router-dom";
import { uploadReadyEnvironmentImage } from "../../../../services/uploadReadyEnvironmentImage.js";
import EnviromentImage from "../../../modules/EnviromentImage/EnviromentImage.jsx";
import { readyEnvironmentImages } from "../../../../dataEnvironment.js";
import { useTranslation } from "../../../../hook/useTranslation.jsx";
import { useState } from "react";
import Loading from "../../../modules/Loading/Loading.jsx";

export default function ReadyEnvironment() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const selectEnvironmentHandler = async (number) => {
    try {
      setLoading(true);
      await uploadReadyEnvironmentImage("default_img", `pic-${number}`);

      navigate("/visualizer");
    } catch (err) {
      console.error("Error selecting environment:", err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="mt-[1.8rem] md:mt-0">
      <div className="hidden md:block w-full pt-6">
        <Slider>
          {readyEnvironmentImages.map((item) => (
            <SwiperSlide
              key={item.id}
              className="relative group overflow-hidden cursor-pointer"
            >
              <EnviromentImage
                item={item}
                onSelect={selectEnvironmentHandler}
              />
            </SwiperSlide>
          ))}
        </Slider>
      </div>
      <div className="pre-made-grid md:hidden">
        <div className="md:hidden">
          <div className="h-auto">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-2.5">
                <PreMadeImage
                  size={1}
                  item={readyEnvironmentImages[0]}
                  selectEnvironmentHandler={selectEnvironmentHandler}
                />
                <PreMadeImage
                  size={1.28}
                  item={readyEnvironmentImages[1]}
                  selectEnvironmentHandler={selectEnvironmentHandler}
                />
                <PreMadeImage
                  size={1.6}
                  item={readyEnvironmentImages[2]}
                  selectEnvironmentHandler={selectEnvironmentHandler}
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <PreMadeImage
                  size={1.6}
                  item={readyEnvironmentImages[3]}
                  selectEnvironmentHandler={selectEnvironmentHandler}
                />
                <PreMadeImage
                  size={1.28}
                  item={readyEnvironmentImages[4]}
                  selectEnvironmentHandler={selectEnvironmentHandler}
                />
                <PreMadeImage
                  size={1}
                  item={readyEnvironmentImages[5]}
                  selectEnvironmentHandler={selectEnvironmentHandler}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {loading && <Loading />}
    </section>
  );
}

function PreMadeImage({ size, item, selectEnvironmentHandler }) {
  const { t } = useTranslation();
  return (
    <div
      className="bg-cover bg-center w-auto rounded-[var(--radius-10)] overflow-hidden relative"
      style={{
        height: `${size * 124}px`,
      }}
      onClick={() => selectEnvironmentHandler(item?.id)}
    >
      <img src={item?.image} className="object-cover h-full w-full" />
      <CircleBlur
        text={t(item?.name)}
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
