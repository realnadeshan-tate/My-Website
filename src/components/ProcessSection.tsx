
import FadeUp from "@/components/FadeUp";
import { PROCESS_STEPS } from "@/lib/data";

export default function ProcessSection() {
  return (
    <section id="process" className="py-[100px]">
      <div className="max-w-[1200px] mx-auto px-10">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">Process</p>
            <h2 className="font-serif font-normal leading-[1.1] mb-4 text-[#111827]" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>From Vision to Execution</h2>
            <p className="text-[#6b7280] text-[16px] leading-[1.7] max-w-[480px] mx-auto">A refined design process that ensures consistency, creativity for every project.</p>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {PROCESS_STEPS.map((step, i) => (
            <FadeUp key={step.num} delay={i * 0.1}>
              <div className="rounded-[18px] bg-white border border-black/[0.07] p-6 flex flex-col gap-4 h-full"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <div className="font-serif text-[48px] text-[#1e2d5a]/20 leading-none">{step.num}</div>
                <h4 className="font-medium text-[16px] text-[#111827]">{step.title}</h4>
                <p className="text-[14px] text-[#6b7280] leading-[1.7]">{step.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={0.2}>
          <div className="flex justify-center gap-3">
            <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] text-[14px] font-medium bg-[#1e2d5a] text-white transition-all duration-200 hover:bg-[#2d4080]"
              style={{ boxShadow: "0 4px 14px rgba(30,45,90,0.22)" }}>Contact Me</a>
            <a href="/projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] text-[14px] font-medium bg-white text-[#111827] border border-black/[0.08] transition-all duration-200 hover:bg-gray-50"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>See Projects</a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
