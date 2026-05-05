import Image from "next/image";

import FadeUp from "@/components/FadeUp";
import { SERVICES } from "@/lib/data";

export default function ServicesSection() {
  return (
    <section id="services" className="py-[100px] bg-white/60">
      <div className="max-w-[1200px] mx-auto px-10">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">Services</p>
            <h2 className="font-serif font-normal leading-[1.1] mb-4 text-[#111827]" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>Crafting Digital Excellence</h2>
            <p className="text-[#6b7280] text-[16px] leading-[1.7] max-w-[480px] mx-auto">Building smooth and engaging digital interactions that elevate user satisfaction.</p>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((svc, i) => (
            <FadeUp key={svc.title} delay={i * 0.08}>
              <div
                className="group rounded-[18px] bg-white border border-black/[0.07] overflow-hidden h-full transition-all duration-200 hover:-translate-y-1"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
              >
                {svc.type === "image" ? (
                  <>
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image src={svc.img!} alt={svc.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-6">
                      <h4 className="font-medium text-[18px] mb-2 text-[#111827]">{svc.title}</h4>
                      <p className="text-[14px] text-[#6b7280] leading-[1.7]">{svc.desc}</p>
                    </div>
                  </>
                ) : (
                  <div className="p-8 flex flex-col gap-4 h-full">
                    <div className="text-[32px]">{svc.icon}</div>
                    <h4 className="font-medium text-[18px] text-[#111827]">{svc.title}</h4>
                    <p className="text-[14px] text-[#6b7280] leading-[1.7]">{svc.desc}</p>
                  </div>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={0.2}>
          <div className="mt-10 rounded-[18px] bg-white border border-black/[0.07] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-1">Ready to start?</p>
              <p className="text-[14px] text-[#6b7280]">Let&apos;s build something great together.</p>
            </div>
            <div className="flex gap-3">
              <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] text-[14px] font-medium bg-[#1e2d5a] text-white transition-all duration-200 hover:bg-[#2d4080]"
                style={{ boxShadow: "0 4px 14px rgba(30,45,90,0.22)" }}>Contact Me</a>
              <a href="/projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] text-[14px] font-medium bg-white text-[#111827] border border-black/[0.08] transition-all duration-200 hover:bg-gray-50"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>See Projects</a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
