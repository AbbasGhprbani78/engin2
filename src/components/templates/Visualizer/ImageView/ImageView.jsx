import { useEffect, useRef, useState } from "react";
import { useImageTokenPointsStore } from "../../../../store/useImageTokenPointsStore";
import Point from "../../../modules/Point/Point";
import { useCompareStore } from "../../../../store/useCompareStore";
import ReactCompareImage from "react-compare-image";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useZoomStore } from "../../../../store/useZoomStore";
import { useTranslation } from "../../../../hook/useTranslation";
export default function ImageView() {
  const imgPath = useImageTokenPointsStore((state) => state.imgPath);
  const points = useImageTokenPointsStore((state) => state.points);
  const setPoints = useImageTokenPointsStore((state) => state.setPoints);
  const compareMode = useCompareStore((state) => state.compareMode);
  const canvasRef = useRef(null);
  const zoomRef = useRef({ zoomIn: null, zoomOut: null, reset: null });
  const [currentImgPath, setCurrentImgPath] = useState(imgPath);
  const [previousImgPath, setPreviousImgPath] = useState(null);
  const [imageSize, setImageSize] = useState(null);
  const [width, setWidth] = useState(null);
  const [height, setHeight] = useState(null);
  const [showPoints, setShowPoints] = useState(true);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const { setZoomActions } = useZoomStore();
  const { t } = useTranslation();

  const handleSceneSize = (imgSize) => {
    if (!imgSize) return;

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    const isMobile = screenWidth < 640;
    const isTablet = screenWidth >= 640 && screenWidth < 1024;

    const maxHeight = screenHeight - 80;
    const maxWidth = isMobile
      ? screenWidth
      : isTablet
      ? screenWidth * 0.95
      : screenWidth - 320;

    const ratio = imgSize.width / imgSize.height;
    const heightBasedWidth = maxHeight * ratio;
    const widthBasedHeight = maxWidth / ratio;

    if (heightBasedWidth <= maxWidth) {
      setWidth(heightBasedWidth);
      setHeight(maxHeight);
    } else {
      setWidth(maxWidth);
      setHeight(widthBasedHeight);
    }
  };

  useEffect(() => {
    if (!imgPath) return;
    const img = new Image();
    img.src = imgPath;
    img.onload = () => {
      setImageSize({ width: img.width, height: img.height });
      handleSceneSize({ width: img.width, height: img.height });
      setPreviousImgPath(currentImgPath);
      setCurrentImgPath(imgPath);
      setIsImageLoading(false);
    };
  }, [imgPath]);

  useEffect(() => {
    const resizeHandler = () => handleSceneSize(imageSize);
    window.addEventListener("resize", resizeHandler);
    return () => window.removeEventListener("resize", resizeHandler);
  }, [imageSize]);

  useEffect(() => {
    if (zoomRef.current.zoomIn && zoomRef.current.zoomOut) {
      setZoomActions(zoomRef.current);
    }
  }, [currentImgPath, compareMode, setZoomActions]);

  if (!currentImgPath)
    return (
      <div className="flex flex-col justify-center items-center h-[calc(100vh-69.6px)] bg-gray-50 text-center p-6">
        <div className="  p-8 flex flex-col items-center gap-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-16 h-16 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5V8.25A2.25 2.25 0 015.25 6h13.5A2.25 2.25 0 0121 8.25V16.5M3 16.5l4.5-4.5 3 3L16.5 9l4.5 4.5M3 16.5l.72.72c.44.44 1.14.44 1.58 0L9.75 13.5l3 3L16.5 12l4.5 4.5"
            />
          </svg>
          <p className="text-gray-600 font-medium text-lg">
            {t("There is no image to display yet")}
          </p>
          <p className="text-gray-400 text-sm">
            {t("When an image is added, it will be displayed here")}
          </p>
        </div>
      </div>
    );

  if (compareMode && previousImgPath) {
    return (
      <div
        className="relative flex justify-center items-center bg-gray-100 overflow-hidden"
        style={{
          width: width ? `${width}px` : "100%",
          height: "calc(100vh - 80px)",
          maxWidth: "100%",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            height: "100%",
          }}
        >
          <ReactCompareImage
            leftImage={previousImgPath}
            rightImage={currentImgPath}
            sliderPositionPercentage={0.5}
            handleSize={40}
            aspectRatio={imageSize ? imageSize.width / imageSize.height : 1}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              width: "auto",
              height: "auto",
              objectFit: "contain",
            }}
            handle={
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "2px solid #fff",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  position: "relative",
                  backgroundColor: "rgba(0,0,0,0.3)",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="white"
                  viewBox="0 0 24 24"
                  style={{ position: "absolute", left: "4px" }}
                >
                  <path d="M14 7l-5 5 5 5V7z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="white"
                  viewBox="0 0 24 24"
                  style={{ position: "absolute", right: "4px" }}
                >
                  <path d="M10 7l5 5-5 5V7z" />
                </svg>
              </div>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex justify-center items-center w-full h-[calc(100vh-69.6px)] bg-gray-100 overflow-hidden">
      <TransformWrapper
        ref={(wrapper) => {
          if (wrapper) {
            zoomRef.current = {
              zoomIn: wrapper.zoomIn,
              zoomOut: wrapper.zoomOut,
              reset: wrapper.resetTransform,
            };
          }
        }}
        panning={{ disabled: true }}
      >
        <TransformComponent>
          <>
            <img
              ref={canvasRef}
              src={currentImgPath}
              alt="Environment"
              style={{
                maxWidth: "100%",
                maxHeight: "calc(100vh - 80px)",
                width: width ? `${width}px` : "auto",
                height: height ? `${height}px` : "auto",
                objectFit: "contain",
                display: "block",
                margin: "auto",
                cursor: "pointer",
              }}
              onClick={() => setShowPoints(!showPoints)}
            />
            <div
              style={{
                width,
                height,
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 3,
              }}
            >
              {!isImageLoading &&
                points.map((point) => (
                  <Point
                    key={point.id}
                    point={point}
                    width={width}
                    height={height}
                    imageSize={imageSize}
                    showPoints={showPoints}
                    points={points}
                    setPoints={setPoints}
                  />
                ))}
            </div>
          </>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
