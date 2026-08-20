"use client";

import { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare, 
  Wrench, 
  CheckCircle2 
} from "lucide-react";
import Link from "next/link";

export default function ContactForm() {
  const [submitType, setSubmitType] = useState<"email" | "whatsapp">("email");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "General Inquiry",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (submitType === "whatsapp") {
      const text = `Hi Scenery Tech! 👋%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Service Needed:* ${formData.service}%0A*Message:* ${formData.message}`;
      const whatsappUrl = `https://wa.me/27747814544?text=${text}`;
      window.open(whatsappUrl, "_blank");
    } else {
      // Standard mailto submission (or replace with Web3Forms endpoint)
      const mailtoUrl = `mailto:hello@scenerytech.co.za?subject=Service Request from ${formData.name}&body=Name: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0AService: ${formData.service}%0D%0AMessage: ${formData.message}`;
      window.location.href = mailtoUrl;
    }
  };

  return (
    <section className="py-20 bg-slate-950 text-white relative overflow-hidden min-h-screen">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 sm:px-12 max-w-6xl relative z-10">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white mt-4 mb-4">
            Let's Get Your Technology <span className="text-emerald-400">Working Again</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
            Have a question? Need a repair? Looking for business IT support? We're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl">
              {/* Tech Corner Borders */}
              <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#3a4075] rounded-tl-3xl pointer-events-none" />
              <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#3a4075] rounded-tr-3xl pointer-events-none" />
              <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#3a4075] rounded-bl-3xl pointer-events-none" />
              <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#3a4075] rounded-br-3xl pointer-events-none" />

              <h2 className="text-2xl font-bold mb-6 text-white border-b border-white/10 pb-4">
                Contact Details
              </h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-2xl shrink-0 text-emerald-400">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Phone</p>
                    <a href="tel:+27747814544" className="text-lg font-semibold hover:text-emerald-400 transition-colors">
                      +27 74 781 4544
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-2xl shrink-0 text-emerald-400">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Email</p>
                    <a href="mailto:hello@scenerytech.co.za" className="text-lg font-semibold hover:text-emerald-400 transition-colors">
                      sibandamojalefa@mail.com
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/10 my-4" />

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-2xl shrink-0 text-emerald-400">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Location</p>
                    <p className="text-lg font-semibold text-slate-200">
                      Johannesburg, South Africa
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 my-4" />

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-2xl shrink-0 text-emerald-400">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Business Hours</p>
                    <p className="text-lg font-semibold text-slate-200">
                      Monday – Friday
                    </p>
                    <p className="text-sm text-slate-400">08:00 – 17:00</p>
                  </div>
                </div>
              </div>

              {/* Book Technician Button */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <a
                  href="#contact-form"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-[#3a4075] text-white font-semibold rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-[#3a4075]/20"
                >
                  <Wrench className="w-4 h-4" />
                  Book Technician
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Contact / Booking Form */}
          <div id="contact-form" className="lg:col-span-7">
            <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
              {/* Tech Corner Borders */}
              <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#3a4075] rounded-tl-3xl pointer-events-none" />
              <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#3a4075] rounded-tr-3xl pointer-events-none" />
              <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#3a4075] rounded-bl-3xl pointer-events-none" />
              <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#3a4075] rounded-br-3xl pointer-events-none" />

              <h2 className="text-2xl font-bold mb-2 text-white">
                Book A Technician | Contact Form
              </h2>
              <p className="text-slate-400 text-sm mb-6">
                Choose how you'd like to reach us below:
              </p>

              {/* Submission Method Toggle */}
              <div className="flex gap-4 p-1.5 bg-white/5 border border-white/10 rounded-2xl mb-8">
                <button
                  type="button"
                  onClick={() => setSubmitType("email")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    submitType === "email"
                      ? "bg-[#3a4075] text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  Via Email
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitType("whatsapp")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    submitType === "whatsapp"
                      ? "bg-emerald-600 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  Via WhatsApp
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Full Name"
                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+27..."
                      className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-400 transition-colors"
                  >
                    <option value="Computer Repairs">Computer & Laptop Repairs</option>
                    <option value="Networking & Wi-Fi">Networking & Wi-Fi Setup</option>
                    <option value="Business IT Support">Business IT Support</option>
                    <option value="Software & Security">Software & Security Setup</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your issue or what you need support with..."
                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white transition-all shadow-lg ${
                    submitType === "whatsapp"
                      ? "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20"
                      : "bg-[#3a4075] hover:bg-slate-800 shadow-[#3a4075]/20"
                  }`}
                >
                  <Send className="w-4 h-4" />
                  {submitType === "whatsapp" ? "Send via WhatsApp" : "Send Email Message"}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}