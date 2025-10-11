import { useTranslation } from "../../../hook/useTranslation";
import CircleBlur from "../CircleBlur/CircleBlur";

export default function EnviromentImage({ item, onSelect }) {
  const { t } = useTranslation();

  return (
    <div
      onClick={() => onSelect(item?.id)}
      className="block rounded-[var(--radius-10)] overflow-hidden relative cursor-pointer"
    >
      <img
        src={item.image}
        className="w-full h-full aspect-[3/1.7] object-cover"
      />
      <CircleBlur text={t(item.name)} />
    </div>
  );
}
