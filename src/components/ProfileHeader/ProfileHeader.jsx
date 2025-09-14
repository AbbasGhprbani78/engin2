import { ArrowDown2 } from "iconsax-react";

export default function ProfileHeader() {
  return (
    <div>
      <div className="flex items-center cursor-pointer gap-2">
        <ArrowDown2 size={20} color="var(--color-2)" />
        <div className="w-[50px] h-[50px] rounded-full overflow-hidden">
          <img
            width={50}
            height={50}
            className="w-full h-full"
            src="/public/images/profileimg.png"
          />
        </div>
      </div>
    </div>
  );
}
