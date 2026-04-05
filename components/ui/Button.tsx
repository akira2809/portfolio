import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-syne font-semibold tracking-wide uppercase transition-all duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#BFFF00] text-black hover:bg-[#8FBF00] active:scale-[0.98]",
    ghost:
      "bg-transparent text-white hover:text-[#BFFF00] border border-transparent hover:border-[#BFFF00]",
    outline:
      "bg-transparent text-white border border-[#1F1F1F] hover:border-[#BFFF00] hover:text-[#BFFF00]",
  };

  const sizes = {
    sm: "text-xs px-4 py-2",
    md: "text-sm px-6 py-3",
    lg: "text-base px-8 py-4",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
