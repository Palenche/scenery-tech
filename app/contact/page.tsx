import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-20">
      <Navbar />
      <ContactForm />
      <div className="text-center py-8 text-sm text-slate-500 bg-slate-950 border-t border-white/10">
        <span className="inline-flex items-center gap-2 text-slate-400">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          Systems Operational
        </span>
      </div>
    </main>
  );
}