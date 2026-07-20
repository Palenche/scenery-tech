import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import ContactButton from "@/components/ContactButton";

export default function Home() {
  return (
    <main className="bg-white text-slate-900">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
            SCENERY TECH
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-xl mx-auto">
          We build, automate, and scale modern tech systems — from infrastructure to intelligent software.
        </p>

        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <button className="px-8 py-3 bg-blue-600 text-white hover:bg-blue-500 rounded-full font-semibold transition shadow-lg shadow-blue-500/20">
            View Services
          </button>

          <ContactButton />
        </div>
      </section>

      {/* Services Section */}
      <Services />

      {/* Footer / Status */}
      <div className="text-center py-10 text-sm text-slate-500">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          Systems Operational
        </span>
      </div>

    </main>
  );
}