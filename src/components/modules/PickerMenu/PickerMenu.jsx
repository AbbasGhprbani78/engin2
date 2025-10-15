import { motion, AnimatePresence } from "framer-motion";

export default function PickerMenu({
  onChoice,
  items = [],
  top = "60px",
  isShow = false,
  width,
}) {
  return (
    <AnimatePresence>
      {isShow && (
        <motion.div
          key="picker-menu"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="absolute w-auto z-2 bg-white backdrop-blur-sm rounded-[var(--radius-10)] shadow-md overflow-hidden"
          style={{
            top,
            width: width || "auto",
          }}
        >
          <div className="flex flex-col">
            {items.map(({ label, value, icon: Icon }, index) => (
              <button
                key={index}
                className="py-[10px] px-[22px] flex items-center   gap-2 text-[12px] font-semibold hover:bg-[#e6e6e6] whitespace-nowrap  transition-colors"
                onClick={() => onChoice(value)}
              >
                {Icon && <Icon size="20" color="#000" variant="bold" />}
                {label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
