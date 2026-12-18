import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  height?: number;
}

export default function Logo({ variant = "light", className, height = 44 }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded",
        className
      )}
      aria-label="MSD Solicitors — Home"
    >
      <Image
        src="/logo.avif"
        alt="MSD Solicitors"
        height={height}
        width={height * 4}
        className="h-auto w-auto object-contain"
        style={{ maxHeight: height }}
        priority
      />
    </Link>
  );
}
