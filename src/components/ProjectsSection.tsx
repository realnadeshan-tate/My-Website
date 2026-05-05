"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PROJECTS } from "@/lib/data";
import FadeUp from "@/components/FadeUp";
import { staggerItem } from "@/lib/animations";

function ProjectCard({ project, index }: { project: (typeof PROJECTS)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  return (
    <motion.div
      ref={ref}
      variants={staggerItem}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-[18px] cursor-pointer bg-white"
      style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}
      whileHover={{ y: -4, boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={project.img} alt={project.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <span className="text-[18px] font-serif font-normal text-white">{project.title}</span>
        </div>
      </div>
      <span className="absolute top-4 left-4 text-[12px] font-medium text-[#6b7280] bg-white/90 backdrop-blur-sm border border-black/[0.07] rounded-full px-3 py-1">
        {project.category}
      </span>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects-home" className="py-[100px]">
      <div className="max-w-[1200px] mx-auto px-10">
        <FadeUp>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">Selected Work</p>
              <h2 className="font-serif font-normal leading-[1.1] text-[#111827]" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>Recent Projects</h2>
            </div>
            <a href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] text-[14px] font-medium bg-white text-[#111827] border border-black/[0.08] transition-all duration-200 hover:bg-gray-50 whitespace-nowrap"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
            >
              View All Projects →
            </a>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
