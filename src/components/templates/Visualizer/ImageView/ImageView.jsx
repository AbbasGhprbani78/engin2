import { useEffect, useRef, useState } from "react";
import { useImageTokenPointsStore } from "../../../../store/useImageTokenPointsStore";
import Point from "../../../modules/Point/Point";
import { useCompareStore } from "../../../../store/useCompareStore";
import ReactCompareImage from "react-compare-image";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useZoomStore } from "../../../../store/useZoomStore";
export default function ImageView() {
  const imgPath = useImageTokenPointsStore((state) => state.imgPath);
  const points = useImageTokenPointsStore((state) => state.points);
  const setPoints = useImageTokenPointsStore((state) => state.setPoints);
  const compareMode = useCompareStore((state) => state.compareMode);
  const canvasRef = useRef(null);
  const [currentImgPath, setCurrentImgPath] = useState(imgPath);
  const [previousImgPath, setPreviousImgPath] = useState(null);
  const [imageSize, setImageSize] = useState(null);
  const [width, setWidth] = useState(null);
  const [height, setHeight] = useState(null);
  const [showPoints, setShowPoints] = useState(true);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const { setZoomActions } = useZoomStore();
  const zoomRef = useRef({ zoomIn: null, zoomOut: null, reset: null });
  const maxHeight = window.innerHeight - 80;
  const maxWidth = window.innerWidth - 320;

  const handleSceneSize = (imgSize) => {
    if (!imgSize) return;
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
    if (!imgPath || imgPath === currentImgPath) return;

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

  if (!currentImgPath)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "calc(100vh - 69.6px)",
          backgroundColor: "#f5f5f5",
        }}
      >
        <p style={{ color: "#777" }}>📷 تصویری برای نمایش وجود ندارد</p>
      </div>
    );

  return (
    <div className="relative flex justify-center items-center w-full h-[calc(100vh-69.6px)] bg-gray-100 overflow-hidden">
      {compareMode && previousImgPath ? (
        <div
          style={{
            position: "relative",
            width: width ? `${width}px` : "auto",
            height: height ? `${height}px` : "auto",
            maxWidth: `${maxWidth}px`,
            maxHeight: `${maxHeight}px`,
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ReactCompareImage
            leftImage={previousImgPath}
            rightImage={currentImgPath}
            sliderPositionPercentage={0.5}
            handleSize={40}
            aspectRatio={`${imageSize?.width}/${imageSize?.height}`}
            style={{
              objectFit: "contain",
              width: "100%",
              height: "100%",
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
      ) : (
        <TransformWrapper
          ref={(wrapper) => {
            if (wrapper && !zoomRef.current.zoomIn) {
              zoomRef.current = {
                zoomIn: wrapper.zoomIn,
                zoomOut: wrapper.zoomOut,
                reset: wrapper.resetTransform,
              };
              setZoomActions(zoomRef.current);
            }
          }}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <TransformComponent>
              <>
                <img
                  ref={canvasRef}
                  src={currentImgPath}
                  alt="Environment"
                  style={{
                    maxWidth: `${maxWidth}px`,
                    maxHeight: `${maxHeight}px`,
                    width: "auto",
                    height: "auto",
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
          )}
        </TransformWrapper>
      )}
    </div>
  );
}
