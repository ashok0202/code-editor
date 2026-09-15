"use client";

import React from "react";
import Link from "next/link";
import {
  RotateCcw,
  Cpu,
  TrendingUp,
  BookmarkCheck,
  Award,
  Flame,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
  accentColor: string;
  glowColor: string;
}

const features: Feature[] = [
  {
    icon: <RotateCcw className="w-7 h-7 text-[#ffb020]" />,
    title: "Active Recall & Spaced Revision",
    description:
      "Never forget a solved problem again. Revisit your past solutions before technical interviews to lock in core algorithms.",
    tag: "Spaced Repetition",
    accentColor: "border-[#ffb020]/30 text-[#ffb020] bg-[#ffb020]/10",
    glowColor:
      "group-hover:border-[#ffb020]/40 group-hover:shadow-[#ffb020]/10",
  },
  {
    icon: <Cpu className="w-7 h-7 text-cyan-400" />,
    title: "Instant Cloud Compiler",
    description:
      "Practice in Java, Python, C++, JavaScript, Go, Rust & TypeScript with zero local setup and sub-second execution speeds.",
    tag: "10+ Languages",
    accentColor: "border-cyan-500/30 text-cyan-400 bg-cyan-500/10",
    glowColor: "group-hover:border-cyan-500/40 group-hover:shadow-cyan-500/10",
  },
  {
    icon: <TrendingUp className="w-7 h-7 text-emerald-400" />,
    title: "Community & Better Approaches",
    description:
      "Learn how to optimize time and space complexity (e.g. O(n²) to O(n)) through community insights and peer code reviews.",
    tag: "O(n²) → O(n)",
    accentColor: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
    glowColor:
      "group-hover:border-emerald-500/40 group-hover:shadow-emerald-500/10",
  },
  {
    icon: <BookmarkCheck className="w-7 h-7 text-purple-400" />,
    title: "Personalized Snippet Vault",
    description:
      "Tag, organize, and archive your code snippets by topic, language, and difficulty for quick reference during revision.",
    tag: "Smart Tagging",
    accentColor: "border-purple-500/30 text-purple-400 bg-purple-500/10",
    glowColor:
      "group-hover:border-purple-500/40 group-hover:shadow-purple-500/10",
  },
  {
    icon: <Award className="w-7 h-7 text-[#d946ef]" />,
    title: "Interview Readiness Tracking",
    description:
      "Track your topic mastery across Arrays, HashMap, Strings, and Sliding Window with actionable visual analytics.",
    tag: "Topic Analytics",
    accentColor: "border-[#d946ef]/30 text-[#d946ef] bg-[#d946ef]/10",
    glowColor:
      "group-hover:border-[#d946ef]/40 group-hover:shadow-[#d946ef]/10",
  },
  {
    icon: <Flame className="w-7 h-7 text-[#ff4d4f]" />,
    title: "Consistent Practice Streaks",
    description:
      "Stay motivated with daily practice goals, streak calendars, and problem targets built to keep your interview momentum going.",
    tag: "Streak Goals",
    accentColor: "border-[#ff4d4f]/30 text-[#ff4d4f] bg-[#ff4d4f]/10",
    glowColor:
      "group-hover:border-[#ff4d4f]/40 group-hover:shadow-[#ff4d4f]/10",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative w-full bg-[#070B14] py-24 overflow-hidden border-t border-white/5">
      {/* Dashed Grid Blueprint Lines Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-linear-to-tr from-[#ffb020]/10 via-[#ff4d4f]/10 to-[#d946ef]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-linear-to-r from-[#ffb020]/10 via-[#ff4d4f]/10 to-[#d946ef]/10 border border-[#ffb020]/20 text-xs font-bold uppercase tracking-wider text-[#ffb020]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Why Choose CodeRecall?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Built for Developers Who Want to{" "}
            <span className="bg-linear-to-r from-[#ffb020] via-[#ff4d4f] to-[#d946ef] text-transparent bg-clip-text">
              Ace Coding Interviews
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Discover the advantages of practicing, recalling, and mastering code
            with a platform designed specifically for long-term retention and
            community growth.
          </p>
        </div>

        {/* 6-Feature Responsive Grid (Centered Card Alignment) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`group relative rounded-3xl bg-[#0c101c]/80 backdrop-blur-xl border border-white/10 p-8 flex flex-col items-center text-center space-y-4 transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/40 ${feature.glowColor}`}
            >
              {/* Feature Centered Icon */}
              <div
                className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${feature.accentColor} transition-transform group-hover:scale-110 duration-300 shadow-md`}
              >
                {feature.icon}
              </div>

              {/* Tag Pill */}
              <span className="text-[11px] font-mono font-semibold px-3 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                {feature.tag}
              </span>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white group-hover:text-[#ffb020] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Centered Bottom CTA Button */}
        <div className="flex flex-col items-center justify-center space-y-3 pt-4">
          <Link href="/code">
            <Button className="px-8 py-6 text-base font-semibold rounded-full bg-linear-to-r from-[#ffb020] via-[#ff4d4f] to-[#d946ef] hover:opacity-95 text-white shadow-xl shadow-red-500/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 border border-white/20 cursor-pointer">
              <span>Start Practicing Now</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <span className="text-xs text-slate-500 font-medium">
            Practice → Save → Recall → Improve
          </span>
        </div>
      </div>
    </section>
  );
}
