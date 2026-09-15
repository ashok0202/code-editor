"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { ArrowRight } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#070B14] border-t border-white/5 mt-auto overflow-hidden text-slate-300">
      {/* Giant Transparent Background Watermark Name (CodeDale Style) */}
      <div className="absolute inset-x-0 top-10 sm:top-12 flex justify-center overflow-hidden pointer-events-none select-none z-0">
        <span className="text-[14vw] sm:text-[15vw] font-black uppercase tracking-tighter text-white/[0.035] leading-none whitespace-nowrap">
          CodeRecall
        </span>
      </div>

      {/* Top Brand Gradient Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#ffb020]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand Logo & Description */}
          <div className="md:col-span-5 space-y-4">
            <Logo size="md" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Save the problems you practice, revisit your solutions anytime,
              and learn optimized approaches from the developer community.
            </p>
          </div>

          {/* Column 2: App Navigation Routes */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-400">
              <li>
                <Link
                  href="/home"
                  className="hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Code Editor
                </Link>
              </li>
              <li>
                <Link
                  href="/snippets"
                  className="hover:text-white transition-colors"
                >
                  Code Snippets
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="hover:text-white transition-colors"
                >
                  Developer Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Newsletter
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Stay ahead with algorithm strategies & interview tips that drive
              results.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 p-1.5 rounded-full bg-[#0c101c] border focus-within:border-[#ffb020]/50 transition-colors shadow-inner max-w-sm"
            >
              <input
                type="email"
                placeholder="Enter your email..."
                className="w-full px-3.5 text-xs bg-transparent text-white focus:outline-none"
              />
              <button
                type="submit"
                className="p-2.5 rounded-full bg-linear-to-r from-[#ffb020] via-[#ff4d4f] to-[#d946ef] hover:opacity-90 text-white shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Row: Copyright & Legal */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <div>© 2026 CodeRecall. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-slate-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
