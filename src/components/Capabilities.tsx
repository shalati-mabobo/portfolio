"use client";

import { motion } from "framer-motion";
import { capabilities } from "@/data/content";

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-4">Capabilities</p>
            <h2 className="font-display text-4xl font-semibold leading-tight text-primary sm:text-5xl">
              One studio,
              <br />
              <span className="text-secondary">four disciplines.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-secondary">
            Most projects need more than one of these at once — a scene
            built in Blender, wired up in Unity, and shipped with a
            web front-end around it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.group}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative flex min-h-[280px] flex-col justify-between bg-surface p-7 transition-colors hover:bg-surface-2"
            >
              <div
                className="absolute inset-x-0 top-0 h-[2px] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
                style={{ background: "var(--gradient-portal)" }}
              />
              <div>
                <span className="font-mono text-xs text-muted">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-primary">
                  {cap.group}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {cap.note}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {cap.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] text-secondary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
