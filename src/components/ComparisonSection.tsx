
import FadeUp from "@/components/FadeUp";
import { COMPARISON_ME, COMPARISON_OTHERS, TAGS_MARQUEE } from "@/lib/data";

export default function ComparisonSection() {
  const doubled = [...TAGS_MARQUEE, ...TAGS_MARQUEE];
  return (
    <section id="comparison" className="py-[100px] bg-white/60">
      <div className="max-w-[1200px] mx-auto px-10">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">Comparison</p>
            <h2 className="font-serif font-normal leading-[1.1] mb-4 text-[#111827]" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>Precision vs Basic</h2>
            <p className="text-[#6b7280] text-[16px] leading-[1.7] max-w-[480px] mx-auto">Precision-driven design and animations, surpassing static and unengaging layouts.</p>
          </div>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            <div className="rounded-[18px] bg-white border border-[#1e2d5a]/20 p-8 flex flex-col gap-6"
              style={{ boxShadow: "0 4px 20px rgba(30,45,90,0.08)" }}>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-[28px] font-normal text-[#111827]">Me</h3>
                <span className="text-[12px] text-[#1e2d5a] font-medium">✦ Recommended</span>
              </div>
              <ul className="flex flex-col gap-3">
                {COMPARISON_ME.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] text-[#374151]">
                    <span className="w-5 h-5 rounded-full bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center text-[11px] flex-shrink-0 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/contact"
                className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[12px] text-[14px] font-medium bg-[#1e2d5a] text-white transition-all duration-200 hover:bg-[#2d4080]"
                style={{ boxShadow: "0 4px 14px rgba(30,45,90,0.22)" }}>
                Contact Me →
              </a>
            </div>
            <div className="rounded-[18px] bg-white border border-black/[0.07] p-8 flex flex-col gap-6"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <h3 className="font-serif text-[28px] font-normal text-[#111827]">Others</h3>
              <ul className="flex flex-col gap-3">
                {COMPARISON_OTHERS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] text-[#9ca3af]">
                    <span className="w-5 h-5 rounded-full bg-red-50 text-red-400 flex items-center justify-center text-[11px] flex-shrink-0 mt-0.5">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeUp>
        <FadeUp delay={0.2}>
          <div className="overflow-hidden border border-black/[0.07] rounded-[999px] py-3 bg-white"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
            <div className="flex whitespace-nowrap tags-track">
              {doubled.map((tag, i) => (
                <span key={i} className="inline-flex items-center gap-4 text-[13px] text-[#6b7280] font-medium px-5">
                  {tag}
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e2d5a]" />
                </span>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
