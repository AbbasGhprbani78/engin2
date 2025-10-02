export default function VideoText() {
  return (
    <section
      className={`distance flex flex-col lg:flex-row lg:items-center lg:justify-between gap-y-[2rem]`}
    >
      <div className="flex flex-col gap-[1rem]">
        <h2 className="title">لورم ایپسوم متن</h2>
        <p className="font-semibold text lg:w-[35vw]">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و
          سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای
          متنوع با هدف بهبود ابزارهای کاربردی می باشد.
        </p>
      </div>
      <div className="rounded-[var(--radius-20)] overflow-hidden w-full max-w-[600px] mx-auto lg:w-max lg:mx-0">
        <video
          src="/public/videos/1.mp4"
          className="object-cover w-full aspect-video"
          controls
        />
      </div>
    </section>
  );
}
