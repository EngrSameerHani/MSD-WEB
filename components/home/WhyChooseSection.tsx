"use client";
import { motion } from "framer-motion";
import { Award, UserCheck, MessageSquare, Star } from "lucide-react";

const reasons = [
  { icon: Award,         title: "Experienced Legal Professionals", description: "Our team brings years of specialist expertise in immigration and family law." },
  { icon: UserCheck,     title: "Personalised Legal Guidance",     description: "Every case is unique. We tailor our advice precisely to your circumstances." },
  { icon: MessageSquare, title: "Transparent Communication",       description: "We keep you informed at every stage — no jargon, no surprises, ever." },
  { icon: Star,          title: "Commitment to Excellence",        description: "We hold ourselves to the highest professional standards in everything we do." },
];

export default function WhyChooseSection() {
  return (
    <section className="py-14 md:py-20 bg-white" aria-label="Why choose MSD Solicitors">
      <div className="container-msd">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">WHY CHOOSE US</p>
            <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.75rem] md:text-[2.2rem] leading-tight">
              Why Choose MSD Solicitors?
            </h2>
            <div className="mt-3 h-[3px] w-10 bg-[#C9A24B] rounded-full mb-8" />

            <div className="space-y-6">
              {reasons.map((r, i) => {
                const Icon = r.icon;
                return (
                  <motion.div
                    key={r.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#C9A24B]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4.5 h-4.5 text-[#C9A24B]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-[#0B1F3F] text-[0.95rem] mb-1">{r.title}</h3>
                      <p className="text-[#6B7280] text-[12.5px] leading-relaxed">{r.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT — navy testimonial card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-[#0B1F3F] to-[#102A56] rounded-2xl p-7 md:p-9 shadow-[0_12px_48px_rgba(11,31,63,0.28)]"
          >
            {/* Stars */}
            <div className="flex items-center gap-1 mb-5" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4.5 h-4.5 text-[#C9A24B] fill-[#C9A24B]" aria-hidden="true" />
              ))}
            </div>

            {/* Quote — PLACEHOLDER: replace with verified client testimonial before launch */}
            <blockquote className="font-serif text-[1.05rem] md:text-lg text-white leading-relaxed mb-6">
              &ldquo;Professional, supportive and incredibly helpful throughout our
              immigration journey. MSD Solicitors made a stressful process feel
              completely manageable. Highly recommended.&rdquo;
            </blockquote>

            {/* Attribution — PLACEHOLDER */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C9A24B]/20 border border-[#C9A24B]/30 flex items-center justify-center shrink-0">
                <span className="font-serif font-bold text-[#C9A24B] text-sm">JD</span>
              </div>
              <div>
                {/* TODO: Replace with real client name and location */}
                <p className="text-sm font-semibold text-white leading-tight">[Client Name]</p>
                <p className="text-xs text-white/50 mt-0.5">London, UK &mdash; Spouse Visa</p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-[10.5px] text-white/30 italic">
                Placeholder testimonial — replace with verified consented client review before launch.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
