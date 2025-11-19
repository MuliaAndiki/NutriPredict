import { ShineBorder } from "@/components/ui/shine-border";

import { PopUpProps } from "../../types/ui";

const PopUp: React.FC<PopUpProps> = ({
  isOpen,
  children,
  onClose,
  className,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className={`${
        className || ""
      } fixed inset-0   z-50 flex items-center justify-center p-4`}
      onClick={onClose}
    >
      <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
      <div
        className="bg-white/10 backdrop-blur-md border border-white/30 shadow-md p-6 rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

export default PopUp;
