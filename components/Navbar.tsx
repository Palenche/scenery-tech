"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -80, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }} 
      transition={{ duration: 0.6 }} 
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/80 shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* LOGO */}
        <Link href="/" className="text-xl font-extrabold text-slate-900 tracking-tight">
          <span className="text-[#3a4075]">SCENERY TECH</span>
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden md:flex gap-8 text-slate-600 font-semibold text-sm">
          <button 
            onClick={() => scrollToSection("services")} 
            className="hover:text-[#3a4075] transition-colors"
          >
            Services
          </button>
          <button 
            onClick={() => scrollToSection("about")} 
            className="hover:text-[#3a4075] transition-colors"
          >
            About
          </button>
          <Link href="/contact" className="hover:text-[#3a4075] transition-colors">
            Contact
          </Link>
        </div>

        {/* CTA BUTTON */}
        <Link 
          href="/contact" 
          className="px-5 py-2.5 bg-[#3a4075] text-white font-medium text-sm rounded-full hover:bg-slate-800 transition-all shadow-md shadow-[#3a4075]/20"
        >
          Get Started
        </Link>
      </div>
    </motion.nav>
  );
}