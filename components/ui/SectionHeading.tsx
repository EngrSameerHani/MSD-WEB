import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string | React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A24B] mb-3 font-sans">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif font-bold leading-tight",
          "text-3xl md:text-4xl lg:text-[2.75rem]",
          light ? "text-white" : "text-[#0B1F3F]"
        )}
      >
        {title}
      </h2>
      {/* Gold underline bar */}
      <div className={cn("mt-4 h-1 w-12 bg-[#C9A24B] rounded-full", align === "center" ? "mx-auto" : "ml-0")} />
      {subtitle && (
        <p
          className={cn(
            "mt-6 text-base md:text-lg leading-relaxed max-w-2xl",
            align === "center" ? "mx-auto" : "",
            light ? "text-gray-300" : "text-[#6B7280]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
