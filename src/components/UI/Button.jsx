// src/components/ui/Button.jsx
export default function Button({
  children,
  variant = "yellow",
  size = "pill",
  className = "",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    yellow: "bg-[#FBD860] text-[#003366] hover:bg-[#EABA17]",
    gold: "bg-[#EABA17] text-[#003366] hover:bg-[#FBD860]",
    white: "bg-white text-[#003366] hover:bg-zinc-100 border-black border",
    white2: "bg-transparent text-[#003366] hover:bg-zinc-100 border-white border border-[2]",
    grey: "bg-gray-600/80 text-white backdrop-blur-sm hover:bg-gray-600",
    blue: "bg-[#2867AD] text-[white] hover:bg-[#EABA17]",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm rounded-md",
    md: "px-4 py-2 text-sm rounded-md",
    lg: "px-6 py-3 text-base rounded-lg",
    pill:
      "min-w-[214px] px-[28px] py-[15px] gap-[10px] text-sm rounded-full",
    pill2:
      "min-w-[150px] px-[28px] py-[15px] gap-[10px] text-sm rounded-full",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
