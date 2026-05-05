"use client";

import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import FadeUp from "@/components/FadeUp";
import { FAQS } from "@/lib/data";

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-black/[0.07]">
      <button className="w-full flex items-center justify-between gap-4 py-5 text-left" onClick={onToggle}>
        <span className="text-[15px] font-medium text-[#111827]">{q}</span>
        <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.2 }}
          className="text-[#1e2d5a] text-[20px] font-light flex-shrink-0">+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div key="answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }} className="overflow-hidden">
            <p className="pb-5 text-[14px] text-[#6b7280] leading-[1.7]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="py-[100px] bg-white/60">
      <div className="max-w-[1200px] mx-auto px-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <FadeUp className="lg:w-[340px] flex-shrink-0">
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">FAQs</p>
            <h2 className="font-serif font-normal leading-[1.1] mb-4 text-[#111827]" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>Questions?<br />Answers!</h2>
            <p className="text-[#6b7280] text-[16px] leading-[1.7] mb-8">Find quick answers to the most common questions about the services offered.</p>
            <div className="rounded-[18px] bg-white border border-black/[0.07] p-6 flex flex-col gap-3"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <h4 className="font-medium text-[16px] text-[#111827]">Get In Touch Now!</h4>
              <p className="text-[14px] text-[#6b7280] leading-[1.7]">Still have questions? Feel free to get in touch with us today!</p>
              <a href="/contact" className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-[12px] text-[14px] font-medium bg-[#1e2d5a] text-white transition-all duration-200 hover:bg-[#2d4080]"
                style={{ boxShadow: "0 4px 14px rgba(30,45,90,0.22)" }}>Ask A Question</a>
            </div>
          </FadeUp>
          <FadeUp className="flex-1" delay={0.1}>
            {FAQS.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} isOpen={openIndex === i} onToggle={() => setOpenIndex(prev => prev === i ? null : i)} />
            ))}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
