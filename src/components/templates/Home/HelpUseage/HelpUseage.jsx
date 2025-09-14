import { useTranslation } from "../../../../hook/useTranslation";

export default function HelpUseage() {
  const { locale } = useTranslation();
  return (
    <section
      className={`flex flex-col pt-6  gap-10 ${
        locale === "fa" ? "font-fa" : "font-en"
      }`}
    >
      {Array(3)
        .fill(0)
        .map((item, i) => (
          <div key={i} className="flex items-center  justify-between w-full">
            <div className="flex flex-col gap-[1rem] w-[35vw]">
              <div className="flex items-center gap-2">
                <span className="h-[40px] w-[40px] rounded-full flex items-center justify-center font-medium text-[1.3rem] bg-[var(--color-1)] text-[var(--color-2)]">
                  {i + 1}
                </span>
                <p className="subtitle">لورم ایپسوم متن</p>
              </div>
              <p className="text font-medium">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است.
              </p>
            </div>
            <img
              src="/public/images/helpuseimg.png"
              className="aspect-[4/2] object-cover"
            />
          </div>
        ))}
    </section>
  );
}
