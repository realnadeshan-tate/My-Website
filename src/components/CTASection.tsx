import FadeUp from "@/components/FadeUp";

interface CTASectionProps {
  secondaryHref?: string;
  secondaryLabel?: string;
}

export default function CTASection({ secondaryHref = "/projects", secondaryLabel = "See Projects" }: CTASectionProps) {
  return (
    <section className="py-[100px]">
      <div className="max-w-[1200px] mx-auto px-10">
        <FadeUp>
          <div
            className="rounded-[24px] bg-white border border-black/[0.07] px-8 md:px-16 py-16 text-center flex flex-col items-center gap-5"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
          >
            <h2 className="font-serif font-normal leading-[1.1] max-w-[640px] text-[#111827]" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>
              Tell Me About Your Next Creative Project
            </h2>
            <p className="text-[#6b7280] text-[16px] max-w-[520px] leading-[1.7]">
              Let&apos;s create captivating digital experiences that engage audiences and drive meaningful brand interactions across diverse platforms.
            </p>
            <div className="flex items-center gap-3 flex-wrap justify-center mt-2">
              <a href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] text-[15px] font-medium bg-[#1e2d5a] text-white transition-all duration-200 hover:bg-[#2d4080] hover:-translate-y-px"
                style={{ boxShadow: "0 4px 16px rgba(30,45,90,0.25)" }}
              >
                Contact Me ↗
              </a>
              <a href={secondaryHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] text-[15px] font-medium bg-white text-[#111827] border border-black/[0.08] transition-all duration-200 hover:bg-gray-50 hover:-translate-y-px"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
              >
                {secondaryLabel}
              </a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
