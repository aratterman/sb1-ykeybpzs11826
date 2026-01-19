import { Mail, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(148,163,184,0.2)] bg-[rgba(15,23,42,0.5)] backdrop-blur-md">
      <div className="container max-w-[var(--max-width)] mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 via-cyan-400 to-indigo-500 flex items-center justify-center">
                <span className="text-[0.95rem] font-extrabold tracking-wider uppercase">BC</span>
              </div>
              <div>
                <div className="font-bold text-lg">Booked Call</div>
                <div className="text-[0.7rem] text-[var(--text-muted)] uppercase tracking-wider">
                  Content → Calls
                </div>
              </div>
            </div>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-sm mb-4">
              Turn your content into booked sales calls with done-for-you video editing and lead generation.
            </p>
            <div className="flex gap-3">
              <a
                href="https://x.com/BookedCall"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[rgba(148,163,184,0.15)] border border-[rgba(148,163,184,0.3)] flex items-center justify-center hover:bg-[rgba(148,163,184,0.25)] transition-all duration-200"
              >
                <Twitter className="w-4 h-4 text-gray-300" />
              </a>
              <a
                href="https://www.youtube.com/@andrewratterman"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[rgba(148,163,184,0.15)] border border-[rgba(148,163,184,0.3)] flex items-center justify-center hover:bg-[rgba(148,163,184,0.25)] transition-all duration-200"
              >
                <Youtube className="w-4 h-4 text-gray-300" />
              </a>
              <a
                href="mailto:andrewratterman@gmail.com"
                className="w-9 h-9 rounded-full bg-[rgba(148,163,184,0.15)] border border-[rgba(148,163,184,0.3)] flex items-center justify-center hover:bg-[rgba(148,163,184,0.25)] transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-gray-300" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-100 mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li>
                <a href="#features" className="hover:text-gray-200 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-gray-200 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-gray-200 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-gray-200 transition-colors">
                  Case Studies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[rgba(148,163,184,0.2)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--text-muted)]">
            © 2026 Booked Call. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[var(--text-muted)]">
            <a href="#" className="hover:text-gray-200 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-200 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-gray-200 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
