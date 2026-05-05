import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import { SITE, SKILLS, EXPERIENCE } from "@/lib/data";
import { TOOL_ICONS, getToolIcon } from "@/components/ToolIcons";

function ToolIcon({ tool }: { tool: (typeof TOOL_ICONS)[0] }) {
  return (
    <div
      className="group relative flex items-center justify-center w-[52px] h-[52px] rounded-[14px] bg-white border border-black/[0.07] transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-default"
      style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}
    >
      {getToolIcon(tool)}
      {/* Tooltip */}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[8px] bg-[#111827] text-white text-[11px] font-medium px-2.5 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
        {tool.name}
      </span>
    </div>
  );
}

export default function AboutSection() {
  const bioParagraphs = SITE.bio.split("\n\n").filter(Boolean);

  return (
    <section id="about" className="py-[100px]">
      <div className="max-w-[1200px] mx-auto px-10">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          <FadeUp className="flex-shrink-0">
            <div className="relative w-[280px] md:w-[320px]">
              <Image
                src={SITE.profileImg}
                alt={SITE.name}
                width={320}
                height={400}
                className="rounded-[18px] object-cover w-full"
                style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
              />
              <div
                className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-md border border-black/[0.08] rounded-full px-3 py-1.5 text-[12px] font-medium text-[#111827]"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}
              >
                <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse" />
                available for work
              </div>
            </div>
          </FadeUp>

          <FadeUp className="flex-1" delay={0.1}>
            <h3 className="font-serif text-[36px] font-normal mb-1 text-[#111827]">
              {SITE.name}
            </h3>
            <p className="text-[#1e2d5a] text-[14px] font-semibold mb-5 tracking-wide">
              {SITE.tagline}
            </p>

            <div className="flex flex-col gap-3 mb-7 max-w-[560px]">
              {bioParagraphs.map((para, i) => (
                <p key={i} className="text-[#6b7280] text-[14px] leading-[1.75]">
                  {para}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="text-[13px] font-medium px-3 py-1.5 rounded-full border border-black/[0.08] text-[#6b7280] bg-white transition-colors duration-200 hover:border-black/20"
                  style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mb-8">
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#6b7280] mb-4 flex items-center gap-2">
                <span>⚙️</span> Software
              </p>
              <div className="flex flex-wrap gap-3">
                {TOOL_ICONS.map((tool) => (
                  <ToolIcon key={tool.name} tool={tool} />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {EXPERIENCE.map((exp) => (
                <div
                  key={`${exp.role}-${exp.company}`}
                  className="rounded-[12px] bg-white border border-black/[0.07] px-4 py-3"
                  style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}
                >
                  <div className="text-[14px] font-semibold text-[#111827]">
                    {exp.role}
                  </div>
                  <div className="text-[13px] text-[#6b7280] mt-0.5">{exp.company}</div>
                  <div className="text-[12px] text-[#1e2d5a] font-medium mt-1">{exp.year}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
