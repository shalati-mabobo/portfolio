"use client";

import { motion } from "framer-motion";

const status = [
  { label: "Discipline", value: "Multimedia Computing" },
  { label: "Focus", value: "Virtual Reality & Web" },
  { label: "Engines", value: "Unity / Blender" },
  { label: "Currently Learning", value: "Digital Twin Systems" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-5">About</p>
          <h2 className="max-w-lg font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            I studied multimedia computing because I wanted to build the
            whole experience — not just the screen, the space around it.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-secondary sm:text-base">
            That&apos;s shaped how I work: I move between Blender and Unity to
            build a scene, then into React and Spring Boot to build the
            product around it. I care less about picking one lane and
            more about what the finished experience feels like to stand
            inside.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-secondary sm:text-base">
            Right now I&apos;m going deeper into generative AI and digital
            twin systems — extending the same instinct for immersive,
            spatial thinking into new territory.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="corner-frame rounded-2xl border border-line bg-surface p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-[0.68rem] uppercase tracking-widest text-muted">
              System Status
            </span>
            <span className="flex items-center gap-2 font-mono text-[0.68rem] text-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_var(--deep-cyan)]" />
              Online
            </span>
          </div>

          <div className="flex flex-col divide-y divide-line">
            {status.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
              >
                <span className="font-mono text-xs text-muted">
                  {item.label}
                </span>
                <span className="text-sm text-primary">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg p-4" style={{ background: "var(--gradient-portal-soft)" }}>
            <p className="font-mono text-[0.7rem] leading-relaxed text-primary">
              render() → build immersive → ship interface → repeat
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
