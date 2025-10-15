import { useTranslation } from "../../../hook/useTranslation";
export default function Loading() {
  const { t } = useTranslation();
  return (
    <div className="fixed h-full w-full inset-0  z-30  flex items-center justify-center bg-white/25">
      <div className="bg-white rounded-[var(--radius-20)] h-auto w-[90vw] sm-[80vw] md:w-[60vw] lg:w-[50vw] xl:w-[40vw]  max-w-[587px] py-8 shadow-sm">
        <div className="flex flex-col gap-y-8 h-auto">
          <div className="flex flex-col items-center justify-center gap-y-6">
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
  );
}
