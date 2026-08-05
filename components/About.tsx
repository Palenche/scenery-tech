"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cpu, CheckCircle } from "lucide-react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 bg-slate-950 text-white relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-12 md:px-20 max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl overflow-hidden"
        >
          {/* Tech Accent Corners */}
          <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#3a4075] rounded-tl-3xl pointer-events-none" />
          <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#3a4075] rounded-tr-3xl pointer-events-none" />
          <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#3a4075] rounded-bl-3xl pointer-events-none" />
          <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#3a4075] rounded-br-3xl pointer-events-none" />

          <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
              <Cpu className="w-8 h-8 text-emerald-400" />
            </div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
              About Scenery Tech
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            We don't just fix computers. <br />
            <span className="text-emerald-400">We solve technology problems.</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-3xl">
            Whether it's repairing a laptop, improving a slow computer, securing a business network, or helping you choose the right technology, our goal is simple:
          </p>

          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl mb-8">
            <p className="text-xl sm:text-2xl font-bold text-center text-white">
              "Make technology work for you."
            </p>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Our approach is built on honest advice, quality workmanship, and reliable support.
          </p>

          <div className="flex items-center gap-3 text-slate-200 font-semibold text-base sm:text-lg pt-4 border-t border-white/10">
            <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
            <span>Because when your technology works, you can focus on what matters most.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}