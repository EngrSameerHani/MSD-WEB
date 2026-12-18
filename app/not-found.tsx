import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory px-4">
      <div className="text-center max-w-lg">
        {/* 404 number */}
        <p className="font-serif font-bold text-[8rem] leading-none text-navy/10 select-none" aria-hidden="true">
          404
        </p>
        <div className="-mt-8">
          <h1 className="font-serif font-bold text-navy text-3xl md:text-4xl mb-4">
            Page Not Found
          </h1>
          <div className="h-1 w-12 bg-gold rounded-full mx-auto mb-6" />
          <p className="text-muted-text leading-relaxed mb-8">
            Sorry, we couldn&apos;t find the page you were looking for. It may have been moved or
            no longer exists.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/" arrow>
              Go Home
            </Button>
            <Button variant="secondary-gold" href="/contact">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
