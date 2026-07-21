"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, ChevronDown, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ProjectCard({ project, index = 0 }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Reveal delay={index * 0.1} className="group">
      <div className="card overflow-hidden transition-all duration-300 hover:border-accent/40 hover:shadow-glow">
        <div className="relative h-56 w-full overflow-hidden bg-base-700">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-950/80 via-transparent to-transparent" />
        </div>

        <div className="p-6 md:p-7">
          <h3 className="font-display text-xl font-semibold text-white">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent-light">
            {project.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-500">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="tech-chip">
                {t}
              </span>
            ))}
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="eyebrow mb-3 mt-6">Key Features</p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink-300">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-cyan" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-6">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 !px-4 text-sm">
              <Github size={15} /> GitHub
            </a>
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !px-4 text-sm">
              Live Demo <ExternalLink size={15} />
            </a>
            <button
              onClick={() => setExpanded((v) => !v)}
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-ink-300 hover:text-white"
              aria-expanded={expanded}
            >
              {expanded ? "Hide Details" : "View Details"}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
