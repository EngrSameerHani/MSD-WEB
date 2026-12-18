import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "secondary-gold" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  href?: string;
  external?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center gap-2 font-semibold text-navy bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] hover:from-[#C9A24B] hover:to-[#B58F3C] shadow-[0_4px_20px_rgba(201,162,75,0.35)] hover:shadow-[0_6px_28px_rgba(201,162,75,0.45)] hover:-translate-y-0.5 transition-all duration-200",
  secondary:
    "inline-flex items-center gap-2 font-semibold border-2 border-white text-white hover:bg-white hover:text-navy transition-all duration-200",
  "secondary-gold":
    "inline-flex items-center gap-2 font-semibold border-2 border-[#C9A24B] text-[#C9A24B] hover:bg-[#C9A24B] hover:text-navy transition-all duration-200",
  ghost:
    "inline-flex items-center gap-2 font-semibold text-navy hover:text-[#C9A24B] transition-colors duration-200",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-full",
  md: "px-6 py-3 text-base rounded-full",
  lg: "px-8 py-4 text-lg rounded-full",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", arrow = false, href, external, children, className, ...props }, ref) => {
    const classes = cn(
      variantClasses[variant],
      sizeClasses[size],
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C9A24B]",
      className
    );

    const content = (
      <>
        {children}
        {arrow && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
      </>
    );

    if (href) {
      return (
        <Link
          href={href}
          className={classes}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
