"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const codeLines = [
  { text: "const developer = {", indent: 0 },
  { text: "name: \"Ashok D\",", indent: 1 },
  { text: "role: \"AI & Full Stack Developer\",", indent: 1 },
  { text: "location: \"Tamil Nadu, India\",", indent: 1 },
  { text: "stack: [\"Python\", \"Django\", \"React\", \"JavaScript\"],", indent: 1 },
  { text: "status: \"Open to opportunities\"", indent: 1 },
  { text: "};", indent: 0 },
];

export default function TerminalPanel() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= codeLines.length) return;
    const timer = setTimeout(() => {
      setVisibleLines((v) => v + 1);
    }, 320);
    return () => clearTimeout(timer);
  }, [visibleLines]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-base-950/80 shadow-glow"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-xs text-ink-700">profile.js</span>
      </div>
      <div className="px-5 py-5 font-mono text-[13px] leading-relaxed">
        {codeLines.slice(0, visibleLines).map((line, i) => (
          <div key={i} style={{ paddingLeft: `${line.indent * 1.1}rem` }}>
            <span className="text-ink-700 select-none">{i + 1}&nbsp;&nbsp;</span>
            <SyntaxLine text={line.text} />
          </div>
        ))}
        {visibleLines < codeLines.length && (
          <span className="ml-6 inline-block h-4 w-2 animate-blink bg-accent-light align-middle" />
        )}
      </div>
    </motion.div>
  );
}

function SyntaxLine({ text }) {
  // Lightweight manual "syntax highlight" split for the fixed lines above.
  const parts = text.split(/("(?:[^"\\]|\\.)*")/g);
  return (
    <span>
      {parts.map((part, i) =>
        part.startsWith('"') ? (
          <span key={i} className="text-cyan">{part}</span>
        ) : (
          <span key={i} className="text-ink-300">{part}</span>
        )
      )}
    </span>
  );
}
