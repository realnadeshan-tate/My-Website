import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import FadeUp from "@/components/FadeUp";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects — Venura Nadeshan",
  description: "Selected work by Venura Nadeshan — Graphic Designer, 3D Product Visualizer and Video Editor.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[68px]">
        <div className="max-w-[1200px] mx-auto px-10 py-20 md:py-28">
          <FadeUp>
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">Selected Work</p>
            <h1 className="font-serif font-normal leading-[1.1] mb-5 text-[#111827]" style={{ fontSize: "clamp(48px, 7vw, 88px)" }}>
              Recent<br /><em className="italic text-[#1e2d5a]">Projects</em>
            </h1>
            <p className="text-[#6b7280] text-[16px] leading-[1.7] max-w-[520px]">
              A curated selection of design and development projects across branding, SaaS, and interactive web experiences.
            </p>
          </FadeUp>
        </div>

        <div className="max-w-[1200px] mx-auto px-10 pb-20">
          <div className="flex flex-col gap-8">
            {PROJECTS.map((project, i) => (
              <FadeUp key={project.slug} delay={i * 0.08}>
                <div
                  className="group rounded-[18px] bg-white border border-black/[0.07] overflow-hidden flex flex-col md:flex-row hover:-translate-y-1 transition-all duration-200"
                  style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
                >
                  <div className="relative md:w-[420px] aspect-[16/10] md:aspect-auto flex-shrink-0 overflow-hidden">
                    <Image src={project.img} alt={project.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-8 flex flex-col justify-center gap-4">
                    <span className="self-start text-[12px] font-medium text-[#6b7280] border border-black/[0.08] rounded-full px-3 py-1 bg-gray-50">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-[32px] font-normal text-[#111827]">{project.title}</h3>
                    <p className="text-[15px] text-[#6b7280] leading-[1.7] max-w-[480px]">{project.description}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        <CTASection secondaryHref="/" secondaryLabel="Back to Home" />
      </main>
      <Footer />
    </>
  );
}
