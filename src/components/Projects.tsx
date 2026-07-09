"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/content";

function ArchitecturePanel() {
  const nodes = ["Client", "API Gateway", "Auth Service", "Ledger DB"];
  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-center gap-3 rounded-2xl border border-line bg-surface p-6 font-mono text-xs">
      {nodes.map((node, i) => (
        <div key={node} className="flex items-center gap-3">
          <span className="w-28 shrink-0 rounded-md border border-line-strong px-3 py-2 text-secondary">
            {node}
          </span>
          {i < nodes.length - 1 && (
            <span className="h-px flex-1 bg-gradient-to-r from-electric via-cyan to-transparent" />
          )}
        </div>
      ))}
      <div className="mt-4 rounded-md border border-line px-3 py-2 text-muted">
        <span className="text-cyan"><a href="https://github.com/shalati-mabobo/financial-system-api.git"> walkthrou1gh the project----</a></span>
      </div>
    </div>
  );
}

function BrowserPanel() {
  return (
    <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-full bg-surface-2 px-3 py-1 font-mono text-[0.65rem] text-muted">
          app.bank/dashboard
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 p-4">
        <div className="col-span-3 rounded-lg border border-line bg-surface-2 p-4">
          <p className="font-mono text-[0.65rem] text-muted">
            Available Balance
          </p>
          <p className="mt-1 font-display text-2xl text-primary">
            R 48,210.55
          </p>
        </div>
        {[60, 35, 80].map((h, i) => (
          <div
            key={i}
            className="flex items-end rounded-lg border border-line bg-surface-2 p-2"
            style={{ height: 90 }}
          >
            
            <div
              className="w-full rounded"
              style={{
                height: `${h}%`,
                background: "var(--gradient-portal-soft)",
              }}
            />
          </div>
          
        ))}
      </div>
    </div>
    
  );
}

function ChatPanel() {
  return (
    <div className="flex h-full min-h-[260px] flex-col justify-end gap-3 rounded-2xl border border-line bg-surface p-5">
      <div className="mr-auto max-w-[80%] rounded-2xl rounded-bl-sm border border-line bg-surface-2 px-4 py-2.5 text-xs text-secondary">
        Help me rewrite my CV summary for a graduate VR role.
      </div>
      <div
        className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-xs text-void"
        style={{ background: "var(--gradient-portal)" }}
      >
        Here&apos;s a version that leads with your Unity and Blender
        project work, then your web stack as a secondary strength...
      </div>
      <div className="mt-1 flex items-center gap-2 rounded-full border border-line px-4 py-2.5">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
        <span className="font-mono text-[0.65rem] text-muted">
          Type a message…
        </span>
      </div>
    </div>
  );
}

const layoutMap: Record<string, () => React.ReactElement> = {
  architecture: ArchitecturePanel,
  browser: BrowserPanel,
  chat: ChatPanel,
};

export default function Projects() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="eyebrow mb-4"
        >
          More Builds
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-lg font-display text-4xl font-semibold leading-tight text-primary sm:text-5xl"
        >
          Products, not exercises.
        </motion.h2>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => {
            const Panel = layoutMap[project.layout];
            const reversed = i % 2 === 1;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.05 }}
                className={`grid grid-cols-1 items-center gap-8 rounded-3xl border border-line bg-surface/40 p-6 sm:p-8 lg:grid-cols-2 lg:gap-14 ${
                  reversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <span
                    className="font-mono text-[0.68rem] uppercase tracking-widest"
                    style={{ color: "var(--violet)" }}
                  >
                    {project.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-primary sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-secondary">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[0.66rem] text-secondary"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <Panel />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
