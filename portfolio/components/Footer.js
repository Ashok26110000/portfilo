import Link from "next/link";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-base-950/60">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-lg font-semibold">
            Ashok D<span className="text-accent">.</span>dev
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            AI &amp; Full Stack Developer building intelligent, scalable
            applications with Python, Django, React and JavaScript.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-ink-500">
            <MapPin size={14} className="text-accent-light" /> Tamil Nadu,
            India
          </p>
        </div>

        <div className="flex gap-10">
          <div>
            <p className="eyebrow mb-3">Navigate</p>
            <ul className="space-y-2 text-sm text-ink-300">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/projects" className="hover:text-white">Projects</Link></li>
              <li><Link href="/education" className="hover:text-white">Education</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">Connect</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://github.com/Ashok26110000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-ink-300 hover:text-white"
                >
                  <Github size={16} /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/ashok-d-ab2a2428a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-ink-300 hover:text-white"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="mailto:ashokharish472@gmail.com"
                  className="flex items-center gap-2 text-sm text-ink-300 hover:text-white"
                >
                  <Mail size={16} /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06] py-5">
        <p className="container-page text-center font-mono text-xs text-ink-700">
          © {year} Ashok D. All rights reserved. Built with Next.js &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
