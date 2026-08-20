"use client";
import { motion } from "framer-motion";
import Link from "next/link";
// 👈 ADDED: Import Next.js Image component for optimal performance and sizing
import Image from "next/image";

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
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/90 border-b border-slate-200/80 shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* ============================================================ */}
        {/* 👈 REPLACED: Swapped "SCENERY TECH" text logo with <Image /> */}
        {/* ============================================================ */}
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <Image
            src="/GeekLogo.png"
            alt="Geek With Tech Logo"
            width={150}
            height={90}
            className="h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden md:flex gap-8 text-slate-600 font-semibold text-sm">
          <Link 
            href="/#services" 
            className="hover:text-[#3a4075] transition-colors"
          >
            Services
          </Link>

          <Link 
            href="/why-us" 
            className="hover:text-emerald-500 hover:text-[#3a4075] transition-colors"
          >
            Why Us
          </Link>

          <Link href="/contact" className="hover:text-[#3a4075] transition-colors">
            Contact
          </Link>
        </div>

        {/* Book Technician BUTTON */}
        <Link 
          href="/contact" 
          className="px-5 py-2.5 bg-[#3a4075] text-white font-medium text-sm rounded-full hover:bg-slate-800 transition-all shadow-md shadow-[#3a4075]/20"
        >
          Book Technician
        </Link>
      </div>
    </motion.nav>
  );
}