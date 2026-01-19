import { useState } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-2xl bg-gradient-to-b from-[rgba(2,6,23,0.9)] to-[rgba(2,6,23,0.6)] border-b border-[rgba(148,163,184,0.18)]">
      <div className="max-w-[var(--max-width)] mx-auto px-6">
        <div className="flex items-center justify-between py-3.5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 via-cyan-400 to-indigo-500 flex items-center justify-center shadow-[0_12px_30px_rgba(59,130,246,0.5)]">
              <span className="text-[0.95rem] font-extrabold tracking-wider uppercase">BC</span>
            </div>
            <div className="flex flex-col">
              <div className="font-bold text-[1.1rem] tracking-tight">Booked Call</div>
              <div className="text-[0.72rem] text-[var(--text-muted)] uppercase tracking-[0.16em]">
                Content → Calls
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-[var(--text-muted)] text-sm opacity-85 hover:text-gray-200 hover:opacity-100 transition-all duration-200">
              Features
            </a>
            <a href="#how-it-works" className="text-[var(--text-muted)] text-sm opacity-85 hover:text-gray-200 hover:opacity-100 transition-all duration-200">
              How It Works
            </a>
            <a href="#pricing" className="text-[var(--text-muted)] text-sm opacity-85 hover:text-gray-200 hover:opacity-100 transition-all duration-200">
              Pricing
            </a>
            <a
              href="#book"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 text-[#0b1120] font-semibold text-[0.85rem] flex items-center gap-1.5 shadow-[0_12px_32px_rgba(37,99,235,0.65)] border border-[rgba(248,250,252,0.12)] hover:shadow-[0_16px_40px_rgba(37,99,235,0.8)] transition-all duration-200"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Call</span>
            </a>
          </div>

          <button
            className="md:hidden text-gray-200 text-xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden flex flex-col gap-4 py-3 pb-5 bg-gradient-to-b from-[rgba(15,23,42,0.98)] to-[rgba(15,23,42,0.92)] border-b border-[rgba(148,163,184,0.3)]">
            <a href="#features" className="text-gray-200 text-[0.95rem]">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-200 text-[0.95rem]">
              How It Works
            </a>
            <a href="#pricing" className="text-gray-200 text-[0.95rem]">
              Pricing
            </a>
            <a
              href="#book"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 text-[#0b1120] font-semibold text-[0.85rem] flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Call</span>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
