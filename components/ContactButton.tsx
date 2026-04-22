"use client";

export default function ContactButton() {
  const handleClick = () => {
    alert("We’ll contact you soon 🚀");
  };

  return (
    <button
      onClick={handleClick}
      className="px-8 py-3 border border-slate-700 hover:bg-slate-900 rounded-full font-semibold transition"
    >
      Contact Us
    </button>
  );
}