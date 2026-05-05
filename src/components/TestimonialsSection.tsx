"use client";

import Image from "next/image";

import { useRef, useEffect, useState } from "react";
import { useInView, motion } from "framer-motion";
import FadeUp from "@/components/FadeUp";
import { TESTIMONIALS, SOCIAL_PROOF_AVATARS } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-[100px]">
      <div className="max-w-[1200px] mx-auto px-10">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">Happy Clients</p>
            <h2 className="font-serif font-normal leading-[1.1] mb-4 text-[#111827]" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>Hear from Satisfied Clients</h2>
            <p className="text-[#6b7280] text-[16px] leading-[1.7] max-w-[480px] mx-auto">Discover how clients have elevated their digital presence through expert designs.</p>
          </div>
        </FadeUp>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        >
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.name}
              variants={staggerItem}
              whileHover={{ y: -4, boxShadow: "0 12px 36px rgba(0,0,0,0.12)" }}
              className="group rounded-[18px] overflow-hidden bg-white border border-black/[0.07]"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={t.img} alt={t.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="text-[12px] font-medium text-[#6b7280] uppercase tracking-[0.1em] mb-1">{t.category}</div>
                <div className="font-medium text-[16px] text-[#111827] mb-1">{t.name}</div>
                <div className="text-[14px] text-[#6b7280] italic">&ldquo;{t.quote}&rdquo;</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <FadeUp delay={0.2}>
          <div
            className="rounded-[18px] bg-white border border-black/[0.07] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <div className="flex items-center gap-5">
              <div className="flex -space-x-3">
                {SOCIAL_PROOF_AVATARS.map((src, i) => (
                  <div key={i} className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                    style={{ zIndex: SOCIAL_PROOF_AVATARS.length - i, boxShadow: "0 1px 4px rgba(0,0,0,0.10)" }}>
                    <Image src={src} alt="" fill className="object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-medium text-[16px] text-[#111827]">
                  Trusted by <span className="text-[#1e2d5a]"><Counter target={1000} />+</span> innovators worldwide
                </h3>
                <p className="text-[13px] text-[#6b7280] mt-0.5">Join hundreds of satisfied clients who trust Sophie&apos;s expertise.</p>
              </div>
            </div>
            <a href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] text-[14px] font-medium bg-[#1e2d5a] text-white transition-all duration-200 hover:bg-[#2d4080] whitespace-nowrap flex-shrink-0"
              style={{ boxShadow: "0 4px 14px rgba(30,45,90,0.22)" }}
            >
              Work With Me →
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
