import React from "react";
import NavigationHeader from "@/components/NavigationHeader";
import WhyChooseSection from "./_components/WhyChooseSection";
import { Cpu, Share2, Shield } from "lucide-react";

export const metadata = {
  title: "CodeRecall | Learn, Write & Master Data Structures & Algorithms",
  description:
    "Save the problems you practice, revisit your solutions anytime, and learn better approaches from the developer community.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070B14] text-white flex flex-col selection:bg-[#ffb020]/30 selection:text-amber-200">
      {/* Top Navigation Header */}
      <NavigationHeader />

      {/* Why Choose CodeRecall Section */}
      <WhyChooseSection />

      {/* Stats Bar & Feature Highlights Section */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-6 rounded-2xl bg-[#0e0e1a]/80 border border-white/5 backdrop-blur-xl text-center space-y-1 hover:border-blue-500/30 transition-colors">
            <div className="text-3xl font-extrabold text-white flex items-center justify-center gap-1">
              <span>10</span>
              <span className="text-blue-400">+</span>
            </div>
            <p className="text-xs font-medium text-slate-400">
              Supported Languages
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e0e1a]/80 border border-white/5 backdrop-blur-xl text-center space-y-1 hover:border-cyan-500/30 transition-colors">
            <div className="text-3xl font-extrabold text-white flex items-center justify-center gap-1">
              <span>0.1</span>
              <span className="text-cyan-400">s</span>
            </div>
            <p className="text-xs font-medium text-slate-400">
              Instant Execution Speed
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e0e1a]/80 border border-white/5 backdrop-blur-xl text-center space-y-1 hover:border-purple-500/30 transition-colors">
            <div className="text-3xl font-extrabold text-white flex items-center justify-center gap-1">
              <span>50K</span>
              <span className="text-purple-400">+</span>
            </div>
            <p className="text-xs font-medium text-slate-400">
              Code Executions Run
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e0e1a]/80 border border-white/5 backdrop-blur-xl text-center space-y-1 hover:border-emerald-500/30 transition-colors">
            <div className="text-3xl font-extrabold text-white flex items-center justify-center gap-1">
              <span>100</span>
              <span className="text-emerald-400">%</span>
            </div>
            <p className="text-xs font-medium text-slate-400">
              Cloud Sandboxed Uptime
            </p>
          </div>
        </div>

        {/* Feature Highlights Grid (Centered Alignment) */}
        <div className="mt-20 max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Everything You Need to{" "}
              <span className="bg-linear-to-r from-[#ffb020] via-[#ff4d4f] to-[#d946ef] text-transparent bg-clip-text">
                Level Up Your Code
              </span>
            </h2>
            <p className="text-sm text-slate-400">
              Designed for developers, interview preparation, and snippet
              collection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0d0d17] border border-white/5 hover:border-blue-500/30 transition-all flex flex-col items-center text-center space-y-4 group">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform shadow-md">
                <Cpu className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                  Multi-Language Execution
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                  Run JavaScript, Python, C++, Java, Go, Rust, and TypeScript
                  with zero setup required.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-[#0d0d17] border border-white/5 hover:border-purple-500/30 transition-all flex flex-col items-center text-center space-y-4 group">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform shadow-md">
                <Share2 className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                  Share & Discover Snippets
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                  Publish your code snippets, star favorite algorithms, and
                  explore solutions created by the community.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-[#0d0d17] border border-white/5 hover:border-cyan-500/30 transition-all flex flex-col items-center text-center space-y-4 group">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-md">
                <Shield className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  Profile & Execution History
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                  Track your stats, view execution logs, manage your saved
                  snippets, and customize your developer workspace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
