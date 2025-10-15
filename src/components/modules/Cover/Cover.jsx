import { useTranslation } from "../../../hook/useTranslation";

export default function Cover() {
  const { t } = useTranslation();
  return (
    <div className="fixed h-full w-full inset-0  z-30  flex items-center justify-center bg-white/25">
      <div className="bg-white sm:rounded-[var(--radius-20)] w-[100vw] h-[100dvh] sm:h-auto  sm:w-[80vw] md:w-[60vw] lg:w-[50vw] xl:w-[40vw]  max-w-[587px] sm:py-8 shadow-sm">
        <div className="flex flex-col ">
          <img
            src="/public/images/imgloadingmob.png"
            className="w-full h-[50dvh] sm:hidden object-cover"
          />
          <div className="flex flex-col gap-y-8 h-[50dvh] sm:h-auto">
            <div className="flex flex-col items-center justify-center gap-y-3">
              <img src="/public/images/loading.gif" width={200} />
              <p className="font-bold text-[18px] ">
                {t("Loading")} <span className="loading-dots ml-1"></span>
              </p>
            </div>
            <p
              dir="ltr"
              className="flex items-center justify-center text-[1.2rem]"
            >
              Powered By <span className="font-medium ms-1"> ARIISCO </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
