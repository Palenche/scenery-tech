import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Services />
      
      {/* Footer / Status */}
      <div className="text-center py-10 text-sm text-slate-500 bg-[#030728] border-t border-white/10">
        <span className="inline-flex items-center gap-2 text-slate-400">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          Systems Operational
        </span>
      </div>
    </main>
  );
}