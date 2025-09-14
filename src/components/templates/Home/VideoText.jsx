import { useTranslation } from "../../../hook/useTranslation";

export default function VideoText() {
  const { locale } = useTranslation();
  return (
    <section
      className={` distance flex items-center justify-between ${
        locale === "fa" ? "font-fa" : "font-en"
      }`}
    >
      <div className="flex flex-col gap-[1rem]">
        <h2 className="title">لورم ایپسوم متن</h2>
        <p className="font-semibold text w-[35vw]">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و
          سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای
          متنوع با هدف بهبود ابزارهای کاربردی می باشد.
        </p>
      </div>
      <div className="rounded-[var(--radius-20)] overflow-hidden">
        <video
          src="/public/videos/1.mp4"
          className="object-cover  aspect-16/9 "
          controls
        />
      </div>
    </section>
  );
}
