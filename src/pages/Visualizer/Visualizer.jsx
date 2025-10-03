import Modal from "../../components/modules/Modal/Modal";
import ActionsBottom from "../../components/templates/Visualizer/ActionsBottom/ActionsBottom";
import ImageView from "../../components/templates/Visualizer/ImageView/ImageView";
import Navbar from "../../components/templates/Visualizer/Navbar/Navbar";
import VisualizerSideBar from "../../components/templates/Visualizer/VisualizerSideBar/VisualizerSideBar";
import { InfoCircle } from "iconsax-react";
export default function Visualizer() {
  return (
    <div
      className="grid grid-cols-10 items-start "
      style={{ height: "calc(100vh - 69.6px)" }}
    >
      <div className="col-span-0 hidden lg:block lg:col-span-3 xl:col-span-2 h-full">
        <VisualizerSideBar />
      </div>
      <div className="col-span-12 lg:col-span-7 xl:col-span-8 h-full  relative bg-[var(--color-4)] ">
        <Navbar />
        <ActionsBottom />
        <ImageView />
        <Modal icon={InfoCircle}>
          <div className="flex items-stretch justify-between gap-3 pt-4  w-[45vw] xl:w-[30vw]">
            <div className="flex flex-col gap-5 w-1/2">
              <div className="flex items-center gap-2">
                <span className="font-semibold">برند:</span>
                <span className="font-medium">کاشی مرجان</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">نام:</span>
                <span className="font-medium">کاشی صحرا (مات)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">مدل:</span>
                <span className="font-medium">DFGF54SDC</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">ابعاد:</span>
                <span className="font-medium">100*100</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">رنگ:</span>
                <span className="font-medium w-[22px] h-[22px] rounded-full overflow-hidden">
                  <img src="/images/product.jpg" />
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">جنس:</span>
                <span className="font-medium">سنگ مرمر</span>
              </div>
            </div>
            <div className="grid grid-cols-2 [grid-template-rows:55.3px_55.3px_55.3px_70px]  gap-2 w-1/2">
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
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
