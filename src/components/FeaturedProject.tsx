"use client";

import { motion } from "framer-motion";
import { featuredProject } from "@/data/content";
import Image from "next/image";
import { withBasePath } from "@/lib/paths";

export default function FeaturedProject() {
  return (
    <section id="work" className="relative py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="eyebrow mb-8"
        >
          Selected Work
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="corner-frame relative overflow-hidden rounded-3xl"
        >
          {/* Clearly marked placeholder — replace with real render / capture */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl sm:aspect-[16/8]">
            <Image
              src={withBasePath("/marabastad.png")}
              alt="marabastad vr project"
              fill
              sizes="(max-width: 768px) 100vw, 70vw"
              className="object-cover"
              unoptimized
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/10 to-transparent" />

          {/* Caption card overlapping the image edge */}
          <div className="glass absolute inset-x-6 bottom-6 rounded-2xl p-6 sm:inset-x-10 sm:bottom-10 sm:p-9 lg:max-w-xl">
            <span
              className="font-mono text-[0.68rem] tracking-widest uppercase"
              style={{ color: "var(--deep-cyan)" }}
            >
              {featuredProject.tag}
            </span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-primary sm:text-3xl">
              {featuredProject.title}
            </h3>
            
            <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
              {featuredProject.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {featuredProject.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line-strong px-3 py-1 font-mono text-[0.66rem] text-secondary"
                >
                  {s}
                </span>
              ))}
            </div>
            <a
              href={featuredProject.href}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
             <span className="text-teal-400">work in progress</span> 
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
