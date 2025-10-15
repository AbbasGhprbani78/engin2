export default function TitleHeader({ text = "", isshow = false }) {
  return (
    <div
      className={`${
        !isshow && "hidden"
      } md:block border-b-[1.5px] border-gray-400 rtl distance`}
    >
      <p className=" mb-1 rtl w-max font-medium text-[1.2rem]">{text}</p>
      <div className="h-[3px] mt-[3px] rounded-t-[2px] bg-gray-900 w-[130px]"></div>
    </div>
  );
}
