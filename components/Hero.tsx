import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-12 overflow-hidden bg-slate-50">
      
      {/* Subtle Azure-style background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Content Box */}
      <div className="relative z-10 max-w-4xl mx-auto">
        
        {/* Main Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-[#3a4075] leading-[1.1]">
          Infrastructure. Automation. Software.{" "}
          <span className="block mt-2 bg-gradient-to-r from-[#3a4075] via-slate-700 to-emerald-600 bg-clip-text text-transparent">
            One Reliable Partner.
          </span>
        </h1>

        {/* Subtitle text */}
        <p className="mt-8 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          We design, deploy, and support modern IT systems—from physical infrastructure to intelligent software and automation.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          
          {/* Primary CTA */}
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#3a4075] text-white hover:bg-[#2e335e] rounded-full font-semibold transition-all shadow-lg shadow-[#3a4075]/20 text-center"
          >
            Explore Our Services
          </a>

          {/* Secondary CTA */}
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-3.5 border-2 border-[#3a4075] text-[#3a4075] hover:bg-[#3a4075] hover:text-white rounded-full font-semibold transition-all text-center"
          >
            Talk to Our Team
          </Link>
          
        </div>
      </div>
    </section>
  );
}