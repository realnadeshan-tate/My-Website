"use client";

import Image from "next/image";
<<<<<<< HEAD
=======
import Link from "next/link";
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
import { motion } from "framer-motion";
import { SITE, MARQUEE_SKILLS } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function HeroSection() {
  const doubled = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS];

  return (
    <section id="hero" className="pt-[68px]">
      {/* Hero body */}
      <div className="max-w-[1100px] mx-auto px-6 pt-20 pb-10 md:pt-28 md:pb-14 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
<<<<<<< HEAD
          {/* Line 1: profile icon + name */}
=======
          {/* Line 1: small icon + "I'm Venura" */}
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
          <motion.div
            variants={staggerItem}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
<<<<<<< HEAD
=======
            {/* Profile icon */}
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
            <div
              className="w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-[20px] overflow-hidden flex-shrink-0"
              style={{ boxShadow: "0 8px 28px rgba(0,0,0,0.16), 0 2px 8px rgba(0,0,0,0.10)" }}
            >
              <Image
                src={SITE.profileImg}
                alt="Venura Nadeshan"
                width={88}
                height={88}
                className="object-cover w-full h-full"
                priority
              />
            </div>
<<<<<<< HEAD
=======

>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
            <h1
              className="font-serif font-normal leading-none text-[#111827]"
              style={{ fontSize: "clamp(52px, 9vw, 110px)" }}
            >
              I&apos;m Venura
            </h1>
          </motion.div>

<<<<<<< HEAD
          {/* Line 2: title + floating icons */}
=======
          {/* Line 2: "Remote Designer" + two floating icons */}
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
          <motion.div
            variants={staggerItem}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <h1
              className="font-serif font-normal leading-none text-[#111827]"
              style={{ fontSize: "clamp(52px, 9vw, 110px)" }}
            >
              Creative Designer
            </h1>

<<<<<<< HEAD
=======
            {/* Clouds icon */}
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
            <div
              className="w-[72px] h-[72px] md:w-[92px] md:h-[92px] rounded-[20px] overflow-hidden flex-shrink-0"
              style={{ boxShadow: "0 8px 28px rgba(0,0,0,0.16), 0 2px 8px rgba(0,0,0,0.10)" }}
            >
              <Image
                src={SITE.creativeIcon1}
                alt=""
                width={92}
                height={92}
                className="object-cover w-full h-full"
                priority
              />
            </div>

<<<<<<< HEAD
=======
            {/* Landscape icon */}
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
            <div
              className="w-[72px] h-[72px] md:w-[92px] md:h-[92px] rounded-[20px] overflow-hidden flex-shrink-0"
              style={{ boxShadow: "0 8px 28px rgba(0,0,0,0.16), 0 2px 8px rgba(0,0,0,0.10)" }}
            >
              <Image
                src={SITE.creativeIcon2}
                alt=""
                width={92}
                height={92}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </motion.div>

          {/* Subtext */}
          <motion.p
            variants={staggerItem}
            className="text-[#6b7280] text-[16px] md:text-[18px] leading-[1.7] max-w-[480px] mt-2"
          >
            Graphic Designer • 3D Product Visualizer • Video Editor creating
            visuals built to capture attention and drive real results.
          </motion.p>

<<<<<<< HEAD
          {/* Buttons — plain <a> tags for full page reload */}
=======
          {/* Buttons */}
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
          <motion.div
            variants={staggerItem}
            className="flex items-center gap-3 flex-wrap justify-center mt-2"
          >
<<<<<<< HEAD
            <a
=======
            <Link
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[14px] text-[15px] font-medium bg-[#1e2d5a] text-white transition-all duration-200 hover:bg-[#2d4080] hover:-translate-y-px"
              style={{ boxShadow: "0 4px 16px rgba(30,45,90,0.30)" }}
            >
              ↗ Get In Touch
<<<<<<< HEAD
            </a>
            <a
=======
            </Link>
            <Link
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
              href="/projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[14px] text-[15px] font-medium bg-white text-[#111827] border border-black/[0.08] transition-all duration-200 hover:bg-gray-50 hover:-translate-y-px"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}
            >
              → See Projects
<<<<<<< HEAD
            </a>
=======
            </Link>
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div
        className="border-t border-b border-black/[0.07] py-4 overflow-hidden bg-white/50"
        style={{ backdropFilter: "blur(8px)" }}
      >
        <div className="flex whitespace-nowrap marquee-track">
          {doubled.map((skill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 text-[13px] text-[#6b7280] font-medium uppercase tracking-[0.12em] px-6"
            >
              {skill}
              <span className="text-[#1e2d5a] text-[8px]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
