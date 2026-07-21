"use client";

import { motion } from "framer-motion";

export default function SkillBar({ name, level }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-sm text-ink-100">{name}</span>
        <span className="font-mono text-xs text-ink-700">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-cyan"
        />
      </div>
    </div>
  );
}
