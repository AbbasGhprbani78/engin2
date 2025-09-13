import { useTranslation } from "../../hook/useTranslation";

export default function Home() {
  const { t, locale } = useTranslation();
  console.log(locale);
  return <div>{t("Hello")}</div>;
}
