import Button from "./Button";
import { cn } from "@/lib/utils";

interface CTABandProps {
  title: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}

export default function CTABand({
  title,
  subtitle,
  primaryLabel = "Book a Consultation →",
  primaryHref = "/book-a-consultation",
  secondaryLabel,
  secondaryHref,
  className,
}: CTABandProps) {
  return (
    <section
      className={cn(
        "bg-gradient-to-br from-navy to-navy-deep py-16 md:py-20",
        className
      )}
      aria-label="Call to action"
    >
      <div className="container-msd text-center">
        <h2 className="font-serif font-bold text-white text-2xl md:text-4xl leading-tight mb-3">
          {title}
        </h2>
        {subtitle && (
          <p className="text-white/75 text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" href={primaryHref} arrow>
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button variant="secondary" href={secondaryHref}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
