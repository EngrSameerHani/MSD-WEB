"use client";
import { motion } from "framer-motion";

const steps = [
  { number: "01", title: "Tell Us About Your Situation",    description: "Share your circumstances with us. The more we understand, the better we can help." },
  { number: "02", title: "Speak With Our Legal Team",       description: "One of our experienced solicitors will assess your case and explain your options clearly." },
  { number: "03", title: "Receive Tailored Guidance",       description: "We provide a personalised legal strategy based on your specific situation and goals." },
  { number: "04", title: "Move Forward With Confidence",   description: "With expert support at every stage, you can move forward knowing you are in safe hands." },
];

export default function HowWeWorkSection() {
  return (
    <section className="py-14 md:py-20 bg-[#FAF7F0]" aria-label="How we work">
      <div className="container-msd">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">OUR PROCESS</p>
          <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.75rem] md:text-[2.2rem] leading-tight">
            A Simple and Supportive Process
          </h2>
          <div className="mt-3 h-[3px] w-10 bg-[#C9A24B] rounded-full mx-auto" />
          <p className="mt-4 text-[#6B7280] text-[13px] leading-relaxed max-w-md mx-auto">
            We make complex legal matters straightforward, guiding you through every step.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Dashed connecting line — desktop */}
          <div className="hidden lg:block absolute top-[1.9rem] left-[14%] right-[14%] border-t-2 border-dashed border-[#C9A24B]/35" aria-hidden="true" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className="flex flex-col items-center text-center"
              >
                {/* Circle */}
                <div className="relative z-10 w-[3.75rem] h-[3.75rem] rounded-full bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] flex items-center justify-center shadow-[0_4px_20px_rgba(201,162,75,0.4)] mb-4">
                  <span className="font-serif font-bold text-[#0B1F3F] text-lg leading-none">{step.number}</span>
                </div>
                <h3 className="font-serif font-bold text-[#0B1F3F] text-[0.95rem] mb-1.5 leading-snug px-1">{step.title}</h3>
                <p className="text-[#6B7280] text-[12.5px] leading-relaxed px-1">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
