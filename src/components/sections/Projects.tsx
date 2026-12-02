"use client";

import { projectsData } from "@/data/projects";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TiltCard } from "@/components/common/TiltCard";
import {
  ExternalLink,
  Sparkles,
  Globe,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
  Languages,
  Layers,
} from "lucide-react";
import { GithubIcon } from "@/components/common/Icons";
import { sound } from "@/lib/sound";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative py-28 md:py-36 bg-[#050508] overflow-hidden border-t border-white/5"
    >
      {/* Background ambient radial glow */}
      <div className="absolute top-1/4 right-0 w-[520px] h-[520px] bg-amber-500/[0.04] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[520px] h-[520px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="projects max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          badge="03 // PROJECTS"
          title="Featured Project"
          subtitle="Real-world web application built to solve student opportunity discovery and application readiness across India."
        />

        <div className="space-y-10">
          {projectsData.map((project) => (
            <TiltCard
              key={project.id}
              className="p-6 sm:p-10 border-white/10 hover:border-white/25 transition-all"
              glowColor="rgba(160, 82, 45, 0.22)"
            >
              {/* Top Showcase Header */}
              <div className="relative rounded-2xl glass-panel bg-[#f7f1e7]/80 dark:bg-gradient-to-br dark:from-[#141010] dark:via-[#12131c] dark:to-[#0b0c12] border border-white/10 overflow-hidden p-6 sm:p-8 mb-8">
                <div className="absolute inset-0 bg-subtle-grid opacity-60 pointer-events-none" />
                <div
                  className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-[100px] opacity-20 dark:opacity-25 pointer-events-none"
                  style={{ backgroundColor: project.accentColor }}
                />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="space-y-4 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-amber-900/10 dark:bg-white/5 text-amber-900 dark:text-amber-200 border border-amber-700/30 dark:border-amber-500/30">
                        <Sparkles className="w-3 h-3 text-amber-700 dark:text-amber-400" />
                        {project.badge}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                        {project.metrics}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-amber-900/10 dark:bg-white/[0.06] border border-amber-800/20 dark:border-white/15 flex items-center justify-center flex-shrink-0 shadow-glass">
                        <GraduationCap className="w-7 h-7 text-amber-800 dark:text-amber-300" />
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
                          ID // {project.id}
                        </p>
                        <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-onest">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <p className="font-editorial italic text-lg sm:text-xl text-slate-200">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Primary Action Buttons */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 lg:flex-col lg:items-stretch lg:min-w-[220px]">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      onMouseEnter={() => sound.playHover()}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-black font-onest font-bold text-xs sm:text-sm tracking-wide hover:bg-slate-200 transition-all shadow-[0_10px_25px_rgba(255,255,255,0.12)]"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Open Live App</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      onMouseEnter={() => sound.playHover()}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full glass-panel border-white/15 hover:border-white/40 text-white font-onest font-semibold text-xs sm:text-sm tracking-wide transition-all"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>View Source Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Overview & Problem Statement */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
                <div className="lg:col-span-7 space-y-4">
                  <div className="font-onest text-xs uppercase tracking-widest text-slate-400 font-semibold">
                    About the App
                  </div>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light">
                    {project.description}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed font-light">
                    {project.problemSolved}
                  </p>
                </div>

                <div className="lg:col-span-5 glass-panel p-5 sm:p-6 rounded-2xl border-white/10 space-y-5">
                  <div>
                    <div className="flex items-center gap-2 font-onest text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">
                      <Languages className="w-4 h-4 text-slate-300" />
                      <span>Language &amp; Regional Reach</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.languages.map((lang) => (
                        <span
                          key={lang}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-xs font-onest text-slate-200"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 font-onest text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">
                      <Layers className="w-4 h-4 text-slate-300" />
                      <span>Technology Stack</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Features & Capabilities */}
              <div className="mb-10">
                <div className="font-onest text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">
                  Core Features &amp; Capabilities
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-2xl glass-panel border-white/10 hover:border-white/25 transition-colors space-y-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <h4 className="font-onest text-sm font-bold text-white leading-snug">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-light pl-6">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* All App Links & Endpoints */}
              <div className="pt-6 border-t border-white/10">
                <div className="font-onest text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">
                  All App Links &amp; Direct Views
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {project.quickLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      onMouseEnter={() => sound.playHover()}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl glass-panel border-white/10 hover:border-white/35 transition-all group"
                    >
                      <div className="min-w-0">
                        <div className="font-onest text-xs font-semibold text-white group-hover:text-slate-200 truncate">
                          {link.label}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {link.description}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
