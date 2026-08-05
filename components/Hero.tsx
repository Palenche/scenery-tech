"use client"; // 👈 ADDED 1: Needed so React handles browser scroll animations

import Link from "next/link";
import { useRef, useEffect } from "react"; // 👈 ADDED 2: React hooks for tracking screen elements
import { motion, useInView, useSpring, useTransform } from "framer-motion"; // 👈 ADDED 3: Framer Motion animation utilities
import { Laptop, Award, Zap } from "lucide-react"; // 👈 ADDED 4: Crisp Lucide icons

// ==========================================
// 👈 ADDED 5: Animated Counter Sub-Component
// ==========================================
// This small helper function handles the 0 -> target number spring roll effect!
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  
  // Triggers ONLY when the element enters the user's viewport
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Smooth physics spring for counting
  const spring = useSpring(0, { mass: 1, stiffness: 35, damping: 20 });
  
  // Transforms raw float numbers into rounded integer text
  const display = useTransform(spring, (current) =>
    Math.floor(current).toLocaleString()
  );

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return (
    <span ref={ref} className="font-extrabold text-2xl sm:text-3xl text-[#3a4075]">
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

export default function Hero() {
  // ==========================================
  // 👈 ADDED 6: Array holding your stat card data
  // ==========================================
  const stats = [
    {
      icon: Laptop,
      value: 49,
      suffix: "+",
      label: "Devices Repaired",
      iconColor: "text-blue-500",
      glowColor: "group-hover:border-blue-500/40",
    },
    {
      icon: Award,
      value: 99,
      suffix: "%",
      label: "Customer Satisfaction",
      iconColor: "text-emerald-500",
      glowColor: "group-hover:border-emerald-500/40",
    },
    {
      icon: Zap,
      value: 24,
      suffix: "h",
      prefix: "< ",
      label: "Avg. Turnaround",
      iconColor: "text-amber-500",
      glowColor: "group-hover:border-amber-500/40",
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-12 overflow-hidden bg-slate-50">
      
      {/* Subtle Azure-style background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Content Box */}
      <div className="relative z-10 max-w-4xl mx-auto -translate-y-4"> {/* Changed -translate-y-24 to -translate-y-12 so everything fits on screen nicely */}
        
        {/* Main Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-[#3a4075] leading-[1.1]">
          Your Complete Technology Partner{" "}
          <span className="block mt-2 bg-gradient-to-r from-[#3a4075] via-slate-700 to-emerald-600 bg-clip-text text-transparent">
            Tech Problems? We Got You Covered
          </span>
        </h1>

        {/* Subtitle text */}
        <p className="mt-8 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Laptop & Computer Repairs | Slow PC? | Virus Removal | Wi-Fi Problems | CCTV | Business IT Support | Data Recovery | Build Websites
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          
          {/* Primary CTA */}
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-3.5 border-2 border-[#3a4075] text-[#3a4075] hover:bg-[#3a4075] hover:text-white rounded-full font-semibold transition-all text-center"
          >
            Book A Technician
          </a>

          {/* Secondary CTA */}
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-3.5 border-2 border-[#3a4075] text-[#3a4075] hover:bg-[#3a4075] hover:text-white rounded-full font-semibold transition-all text-center"
          >
            View Our Services
          </Link>
          
        </div>

        {/* Trusting our services */}
        <p className="mt-8 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          ✔Fast Response Time ✔Affordable Pricing ✔Qualified Technicians ✔Johannesburg & PTA Based 
        </p>

        {/* ============================================================== */}
        {/* 👈 ADDED 7: THE ANIMATED STATS GRID (Placed right under Trust text) */}
        {/* ============================================================== */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-3xl mx-auto">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                className={`group relative bg-white/90 backdrop-blur-sm border border-slate-200/90 rounded-xl p-5 flex flex-col items-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${stat.glowColor}`}
              >
                {/* Floating Animated Icon */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.3,
                  }}
                  className="p-2.5 bg-slate-100 rounded-lg mb-2"
                >
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </motion.div>

                {/* Animated Number Output */}
                <div className="flex items-center">
                  {stat.prefix && (
                    <span className="font-extrabold text-2xl sm:text-3xl text-[#3a4075] mr-1">
                      {stat.prefix}
                    </span>
                  )}
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Text Label */}
                <span className="text-[11px] font-bold text-slate-500 mt-1 uppercase tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}