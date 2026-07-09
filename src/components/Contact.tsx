"use client";

import { motion } from "framer-motion";
import { socials } from "@/data/content";


export default function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-line px-6 py-16 text-center sm:px-16 sm:py-24"
        >
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: "var(--gradient-portal-soft)", opacity: 0.6 }}
          />
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-20" />

          <p className="eyebrow relative mb-5">Get In Touch</p>
          <h2 className="relative mx-auto max-w-2xl font-display text-4xl font-semibold leading-tight text-primary sm:text-6xl">
            Building something worth
            <span className="text-gradient"> stepping into?</span>
          </h2>
          <p className="relative mx-auto mt-6 max-w-md text-sm text-secondary sm:text-base">
            Open to graduate roles and select freelance projects across
            VR, 3D and front-end development.
          </p>

          <a
            href="mailto:hello@shalatimabobo.com"
            className="relative mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium text-void"
            style={{ background: "var(--gradient-portal)" }}
          >
            shalatimabobo@gmail.com
          </a>
        </motion.div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 sm:flex-row">
          <span className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} Shalati Mabobo. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-6">
         <a href="mailto:shalatimabobo@gmail.com"
         className="rounded-full px-3 py-2 font-mono text-xs text-secondary transition-all duration-300 hover:bj-cyan/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)] hover:scale-105"
         >Email</a>
          <a href="https://www.linkedin.com/in/shalati-mabobo-3738552b1"
          className="rounded-full px-3 py-2 font-mono text-xs text-secondary transition-all duration-300 hover:bj-cyan/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)] hover:scale-105">LindkeIn</a>
          <a href="https://github.com/shalati-mabobo"
          className="rounded-full px-3 py-2 font-mono text-xs text-secondary transition-all duration-300 hover:bj-cyan/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)] hover:scale-105">Github</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
