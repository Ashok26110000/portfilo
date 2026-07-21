"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, MessageSquare } from "lucide-react";
import NodeNetwork from "@/components/NodeNetwork";
import TerminalPanel from "@/components/TerminalPanel";

const highlights = [
  "Builds AI-powered applications with Python & TensorFlow",
  "Ships production-ready full stack apps with Django & React",
  "Writes clean, scalable, and well-documented code",
  "Solves real-world problems through practical engineering",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-16 right-0 w-[640px] max-w-[70vw] opacity-60">
        <NodeNetwork />
      </div>

      <div className="container-page relative grid gap-14 pb-24 pt-16 md:grid-cols-[1.1fr_0.9fr] md:pt-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-5 flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse-slow" />
            Available for full-time opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m Ashok D
            <span className="mt-2 block gradient-text">
              AI &amp; Full Stack Developer
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300"
          >
            Passionate about building AI-powered applications and modern web
            solutions using Python, Django, React, and JavaScript.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-7 grid max-w-xl gap-3 sm:grid-cols-2"
          >
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-ink-500">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-light" />
                {h}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link href="/projects" className="btn-primary">
              View Projects <ArrowUpRight size={16} />
            </Link>
            <a href="/resume.pdf" download className="btn-secondary">
              Download Resume <Download size={16} />
            </a>
            <Link href="/contact" className="btn-secondary">
              Contact Me <MessageSquare size={16} />
            </Link>
          </motion.div>
        </div>

        <div className="flex items-start justify-center md:justify-end">
          <div className="animate-float">
            <TerminalPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
