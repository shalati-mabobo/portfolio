"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Image from "next/image";
import { withBasePath } from "@/lib/paths";

const PortalScene = dynamic(() => import("@/components/canvas/PortalScene"), {
  ssr: false,
});

const roles = ["VR DEVELOPER", "FRONT-END DEVELOPER", "3D DEVELOPER", "CREATIVE TECHNOLOGIST"];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      <div className="absolute inset-0 -z-10">
        <PortalScene />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-void" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        {/* Left — identity */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="eyebrow mb-5"
          >
            Multimedia Computing Graduate — Based in South Africa
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[13vw] font-semibold leading-[0.95] tracking-tight text-primary sm:text-6xl lg:text-7xl"
          >
            Shalati
            <br />
            <span className="text-gradient">Mabobo</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-7 flex flex-wrap gap-x-4 gap-y-2"
          >
            {roles.map((role, i) => (
              <span
                key={role}
                className="font-mono text-xs tracking-wide text-secondary sm:text-sm"
              >
                {role}
                {i < roles.length - 1 && (
                  <span className="ml-4 text-muted">/</span>
                )}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-7 max-w-md text-base leading-relaxed text-secondary"
          >
            I build immersive worlds and the interfaces around them —
            moving between Unity, Blender and the browser to make
            technology feel like something you can step into.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group relative overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium text-void"
              style={{ background: "var(--gradient-portal)" }}
            >
              <span className="relative z-10">Enter the Work</span>
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line-strong px-7 py-3.5 text-sm font-medium text-primary transition-colors hover:border-cyan hover:text-cyan"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* Right — portrait, movie-poster treatment */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="corner-frame relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            {/*outer glow */}
            <div className="absolute -inset-2 rounded-[32px] bg-cyan-500/20 blur-2xl"></div>
             {/*image frame*/}
             <div  className="relative overflow-hidden rounded-[32px] border border-cyan-400/30 bg-[#0B1020] p-2 shadow-[0_0_40px_rgba(0,255,255,0.25)]">
            <Image
              src={withBasePath("/profile.jpeg")}
              alt="shalati mabobo"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="rounded-[24px] object-cover"
              unoptimized
              />
             <div className="absolute -inset-1 bg-gradient-to-t from-slate-950/60 via-transparent to cyan-500/10"></div>
            
            </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-void/80 to-transparent" />
          </div>

          <div className="glass absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full px-5 py-2.5 text-xs sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_var(--deep-cyan)]" />
            <span className="font-mono uppercase tracking-[0.25em] text-teal-300">
              open to opportunities
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-8 left-6 hidden items-center gap-3 sm:flex"
      >
        <div className="h-9 w-px bg-gradient-to-b from-cyan to-transparent" />
        <span className="eyebrow">Scroll</span>
      </motion.div>
    </section>
  );
}
