"use client";

import { motion } from "framer-motion";

// A restrained, ambient neural-network motif for the hero background.
// Nodes + edges reference the "AI" half of the brief without being loud.
const nodes = [
  { x: 60, y: 80 }, { x: 180, y: 40 }, { x: 180, y: 150 },
  { x: 320, y: 20 }, { x: 320, y: 100 }, { x: 320, y: 190 },
  { x: 460, y: 70 }, { x: 460, y: 160 },
  { x: 580, y: 110 },
];

const edges = [
  [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5],
  [3, 6], [4, 6], [4, 7], [5, 7], [6, 8], [7, 8],
];

export default function NodeNetwork({ className = "" }) {
  return (
    <svg
      viewBox="0 0 640 220"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => (
        <motion.line
          key={`${a}-${b}`}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="url(#edgeGradient)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 1.2, delay: 0.4 + i * 0.06, ease: "easeInOut" }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i % 3 === 0 ? 4 : 3}
          fill={i % 3 === 0 ? "#22D3EE" : "#4F7CFF"}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0.4, 1, 0.4], scale: 1 }}
          transition={{
            opacity: { duration: 3, repeat: Infinity, delay: i * 0.3 },
            scale: { duration: 0.4, delay: i * 0.08 },
          }}
        />
      ))}
      <defs>
        <linearGradient id="edgeGradient" x1="0" y1="0" x2="640" y2="220">
          <stop offset="0%" stopColor="#4F7CFF" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
    </svg>
  );
}
