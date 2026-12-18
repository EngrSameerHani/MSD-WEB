"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  icon?: React.ReactNode;
  className?: string;
  index?: number;
}

export default function ServiceCard({
  title,
  description,
  href,
  image,
  imageAlt,
  icon,
  className,
  index = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "group bg-white rounded-2xl border border-gray-100 overflow-hidden",
        "shadow-[0_2px_20px_rgba(11,31,63,0.08)] hover:shadow-[0_12px_40px_rgba(11,31,63,0.18)]",
        "hover:-translate-y-1 transition-all duration-300",
        className
      )}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
        {icon && (
          <div className="absolute bottom-4 left-4 w-10 h-10 bg-gold rounded-lg flex items-center justify-center text-navy">
            {icon}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-serif font-bold text-xl text-navy mb-2 leading-snug">{title}</h3>
        <p className="text-muted-text text-sm leading-relaxed mb-4">{description}</p>
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-hover transition-colors duration-150 group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
          aria-label={`Learn more about ${title}`}
        >
          Learn More
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}
