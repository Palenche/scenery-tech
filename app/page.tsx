export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-6">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Scenery Tech
        </h1>
        <p className="mt-4 text-xl text-slate-400 max-w-2xl">
          We build the digital infrastructure for the next generation. 
          Innovation meets aesthetic.
        </p>
        
        <div className="mt-10 flex gap-4 justify-center">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-full font-bold transition">
            View Projects
          </button>
          <button className="px-8 py-3 border border-slate-700 hover:bg-slate-900 rounded-full font-bold transition">
            Contact Us
          </button>
        </div>
      </div>

      {/* Status Indicator */}
      <div className="absolute bottom-10 flex items-center gap-2 text-sm text-slate-500">
        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
        Systems Operational
      </div>
    </main>
  );
}