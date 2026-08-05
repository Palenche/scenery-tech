"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  Home, 
  Wrench, 
  Handshake, 
  MessageSquare, 
  ShieldCheck,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const whyUsData = [
  {
    icon: Zap,
    title: "Fast Response",
    desc: "We respond quickly and work efficiently to minimize downtime.",
    color: "text-amber-500",
  },
  {
    icon: Home,
    title: "Home & Business Support",
    desc: "Whether you're at home or running a business, we've got you covered.",
    color: "text-blue-500",
  },
  {
    icon: Wrench,
    title: "Quality Workmanship",
    desc: "We focus on doing the job properly the first time using trusted hardware and software.",
    color: "text-emerald-500",
  },
  {
    icon: Handshake,
    title: "Honest Advice",
    desc: "We'll recommend only what you actually need—no unnecessary upgrades or hidden costs.",
    color: "text-purple-500",
  },
  {
    icon: MessageSquare,
    title: "Friendly Support",
    desc: "We explain technical issues in plain language so you always know what's happening.",
    color: "text-cyan-500",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Solutions",
    desc: "From repairs to networking and security, we build solutions designed to last.",
    color: "text-rose-500",
  },
];

export default function WhyUs() {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(whyUsData.length / 2);

  const handleNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const activeCards = whyUsData.slice(currentPage * 2, currentPage * 2 + 2);

  return (
    <section id="why-us" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="container mx-auto px-6 sm:px-12 md:px-20 relative z-10 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
            Why Choose Us
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Practical IT support designed around speed, honesty, and lasting results.
          </p>
        </div>

        <div className="min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
            >
              {activeCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div
                    key={idx}
                    className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col justify-between shadow-2xl transition-all group hover:bg-white/10"
                  >
                    {/* Glowing Blue Corner Lines */}
                    <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#3a4075] rounded-tl-2xl pointer-events-none group-hover:border-emerald-400 transition-colors" />
                    <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#3a4075] rounded-tr-2xl pointer-events-none group-hover:border-emerald-400 transition-colors" />
                    <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#3a4075] rounded-bl-2xl pointer-events-none group-hover:border-emerald-400 transition-colors" />
                    <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#3a4075] rounded-br-2xl pointer-events-none group-hover:border-emerald-400 transition-colors" />

                    <div>
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10 w-fit mb-5">
                        <Icon className={`w-7 h-7 ${card.color}`} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">
                        {card.title}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#3a4075] transition-all"
            aria-label="Previous cards"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`h-2.5 rounded-full transition-all ${
                  currentPage === index
                    ? "w-8 bg-emerald-400"
                    : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#3a4075] transition-all"
            aria-label="Next cards"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}