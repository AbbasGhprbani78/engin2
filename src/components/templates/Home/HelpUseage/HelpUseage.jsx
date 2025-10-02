export default function HelpUseage() {
  return (
    <section className={`flex flex-col lg:pt-6  gap-10 mt-[1.8rem] lg:mt-0`}>
      {Array(3)
        .fill(0)
        .map((item, i) => (
          <div
            key={i}
            className="flex flex-col lg:flex-row lg:items-center  lg:justify-between w-full gap-y-6"
          >
            <div className="flex flex-col gap-[1rem] lg:w-[35vw]">
              <div className="flex items-center gap-2">
                <span className="h-[30px] w-[30px] md:h-[40px] md:w-[40px] rounded-full flex items-center justify-center font-medium md:text-[1.3rem] bg-[var(--color-1)] text-[var(--color-2)]">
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
