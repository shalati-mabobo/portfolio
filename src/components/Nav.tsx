"use client";

import { motion } from "framer-motion";
import { nav } from "@/data/content";

export default function Nav() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-6"
    >
      <div className="glass flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 sm:px-7">
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-tight text-primary sm:text-base"
        >
          SHALATI<span className="text-cyan">.</span>MABOBO
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="eyebrow transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-line-strong px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-cyan hover:text-cyan sm:text-sm"
        >
          Let&apos;s Talk
        </a>
      </div>
    </motion.header>
  );
}
