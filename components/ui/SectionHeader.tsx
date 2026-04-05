interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  eyebrow,
  heading,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-3 ${
        align === "center" ? "items-center text-center" : "items-start"
      }`}
    >
      {eyebrow && (
        <span className="eyebrow">{eyebrow}</span>
      )}
      <h2 className="text-h2 text-white">{heading}</h2>
      {description && (
        <p className="text-[#A0A0A0] font-inter text-base max-w-xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
