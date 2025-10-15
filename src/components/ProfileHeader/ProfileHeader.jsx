import { ArrowDown2 } from "iconsax-react";

export default function ProfileHeader() {
  return (
    <div>
      <div className="flex items-center cursor-pointer gap-2">
        <ArrowDown2 size={20} color="var(--color-2)" />
        <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
          <img
            width={40}
            height={40}
            className="w-full h-full"
            src="/public/images/profileimg.png"
          />
        </div>
      </div>
    </div>
  );
}
