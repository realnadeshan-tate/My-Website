"use client";


import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import FadeUp from "@/components/FadeUp";
import { SITE } from "@/lib/data";

type FormState = { name: string; email: string; subject: string; message: string; };
const INITIAL_FORM: FormState = { name: "", email: "", subject: "", message: "" };
const SERVICES = [
  "Graphic Design",
  "3D Product Visualization",
  "Video Editing",
  "Branding & Rebranding",
  "Social Media Design",
  "Other",
];

// LinkedIn SVG icon
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

// Instagram SVG icon
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

// WhatsApp SVG icon
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm(INITIAL_FORM); }, 3000);
  };

  const inputClass = "w-full rounded-[10px] bg-[#f9fafb] border border-black/[0.08] text-[#111827] text-[14px] px-4 py-3 placeholder:text-[#9ca3af] focus:outline-none focus:border-[#1e2d5a]/40 focus:ring-2 focus:ring-[#1e2d5a]/10 transition-all duration-200";
  const labelClass = "block text-[13px] font-medium text-[#374151] mb-2";

  return (
    <>
      <Navbar />
      <main className="pt-[68px]">
        {/* Page hero */}
        <div className="max-w-[1200px] mx-auto px-10 py-20 md:py-28">
          <FadeUp>
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">Contact</p>
            <h1 className="font-serif font-normal leading-[1.1] mb-5 text-[#111827]" style={{ fontSize: "clamp(48px, 7vw, 88px)" }}>
              Reach Me<br /><em className="italic text-[#1e2d5a]">Anytime</em>
            </h1>
            <p className="text-[#6b7280] text-[16px] leading-[1.7] max-w-[520px]">
              Have a project in mind? Let&apos;s create something extraordinary together.
            </p>
          </FadeUp>
        </div>

        <div className="max-w-[1200px] mx-auto px-10 pb-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

            {/* ── Left info column ── */}
            <FadeUp className="lg:w-[380px] flex-shrink-0">
              <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#6b7280] mb-4">Get In Touch</p>
              <h2 className="font-serif font-normal leading-[1.1] mb-4 text-[#111827]" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>
                Let&apos;s build something great together
              </h2>
              <p className="text-[#6b7280] text-[15px] leading-[1.7] mb-8">
                Reach out any time. I typically respond within 24 hours.
              </p>

              {/* Contact cards */}
              <div className="flex flex-col gap-4 mb-8">
                {/* Email */}
                <div className="rounded-[14px] bg-white border border-black/[0.07] p-5"
                  style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                  <div className="text-[22px] mb-3">✉️</div>
                  <h4 className="font-medium text-[15px] mb-1 text-[#111827]">Email Me</h4>
                  <p className="text-[13px] text-[#6b7280] leading-[1.7] mb-3">
                    Send me an email and I&apos;ll get back to you as soon as possible.
                  </p>
                  <a href={`mailto:${SITE.email}`}
                    className="text-[13px] text-[#1e2d5a] hover:text-[#2d4080] transition-colors duration-200 font-medium break-all">
                    {SITE.email}
                  </a>
                </div>

                {/* WhatsApp */}
                <div className="rounded-[14px] bg-white border border-black/[0.07] p-5"
                  style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                  <div className="text-[22px] mb-3">💬</div>
                  <h4 className="font-medium text-[15px] mb-1 text-[#111827]">WhatsApp</h4>
                  <p className="text-[13px] text-[#6b7280] leading-[1.7] mb-4">
                    Prefer messaging? Chat with me directly on WhatsApp.
                  </p>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-[14px] font-medium bg-[#25D366] text-white transition-all duration-200 hover:bg-[#1ebe5d] hover:-translate-y-px"
                    style={{ boxShadow: "0 4px 12px rgba(37,211,102,0.30)" }}
                  >
                    <WhatsAppIcon />
                    {SITE.whatsappNumber}
                  </a>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3 flex-wrap">
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium border border-black/[0.08] text-[#374151] bg-white transition-all duration-200 hover:border-[#0077b5]/40 hover:text-[#0077b5] hover:bg-blue-50"
                  style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
                >
                  <aedInIcon />
                  LinkedIn
                </a>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium border border-black/[0.08] text-[#374151] bg-white transition-all duration-200 hover:border-[#E1306C]/40 hover:text-[#E1306C] hover:bg-pink-50"
                  style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
                >
                  <InstagramIcon />
                  Instagram
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium border border-black/[0.08] text-[#374151] bg-white transition-all duration-200 hover:border-[#25D366]/40 hover:text-[#25D366] hover:bg-green-50"
                  style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
            </FadeUp>

            {/* ── Right: Contact form ── */}
            <FadeUp className="flex-1" delay={0.1}>
              <div className="rounded-[18px] bg-white border border-black/[0.07] p-8"
                style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
                <h3 className="font-serif text-[24px] font-normal mb-1 text-[#111827]">
                  I&apos;d love to help! Let me know how
                </h3>
                <p className="text-[14px] text-[#6b7280] mb-7">
                  Fill out the form below and I&apos;ll get back to you as soon as possible.
                </p>

                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>Full Name</label>
                      <input type="text" id="name" name="name" value={form.name} onChange={handleChange}
                        placeholder="Your name" required className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>Email Address</label>
                      <input type="email" id="email" name="email" value={form.email} onChange={handleChange}
                        placeholder="your@email.com" required className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className={labelClass}>Subject of Interest</label>
                    <select id="subject" name="subject" value={form.subject} onChange={handleChange} className={inputClass}>
                      <option value="" disabled>Select a service…</option>
                      {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>Tell me about your project</label>
                    <textarea id="message" name="message" value={form.message} onChange={handleChange}
                      rows={5} placeholder="Describe your project, timeline, and budget…"
                      required className={`${inputClass} resize-none`} />
                  </div>

                  <button type="submit"
                    className={`w-full py-4 rounded-[10px] text-[14px] font-medium transition-all duration-300 ${
                      submitted
                        ? "bg-[#16a34a] text-white"
                        : "bg-[#1e2d5a] text-white hover:bg-[#2d4080] hover:-translate-y-px"
                    }`}
                    style={{ boxShadow: submitted ? "0 4px 14px rgba(22,163,74,0.25)" : "0 4px 14px rgba(30,45,90,0.22)" }}
                  >
                    {submitted ? "✓ Message Sent!" : "Send Your Message ↗"}
                  </button>
                </form>
              </div>
            </FadeUp>
          </div>
        </div>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
