import { useTranslation } from "../../../hook/useTranslation";

export default function TitleHeader({ text = "" }) {
  const { locale } = useTranslation();

  return (
    <div
      className={`border-b-[1.5px] border-gray-400 rtl distance ${
        locale === "fa" ? "font-fa" : "font-en"
      } `}
    >
      <p className=" mb-1 rtl w-max font-medium text-[1.2rem]">{text}</p>
      <div className="h-[3px] mt-[3px] rounded-t-[2px] bg-gray-900 w-[130px]"></div>
    </div>
  );
}
