import { Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-14 md:py-20">
      <div className="absolute inset-[-200px] opacity-35 -z-10 bg-[radial-gradient(circle_at_10%_0%,_rgba(96,165,250,0.25),_transparent_55%),_radial-gradient(circle_at_90%_0%,_rgba(56,189,248,0.25),_transparent_55%),_radial-gradient(circle_at_50%_80%,_rgba(248,250,252,0.05),_transparent_60%)]"></div>

      <div className="container max-w-[var(--max-width)] mx-auto px-6">
        <div className="grid md:grid-cols-[1.4fr_1.1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-[rgba(15,23,42,0.85)] border border-[rgba(148,163,184,0.45)] mb-5">
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-indigo-500 text-[0.7rem] uppercase tracking-[0.16em] font-bold text-[#020617]">
                New
              </span>
              <span className="text-[0.74rem] font-medium text-[var(--text-muted)]">
                AI-Powered Lead Generation
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight mb-5">
              Turn Your Content Into{' '}
              <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-orange-500 bg-clip-text text-transparent">
                Booked Sales Calls
              </span>
            </h1>

            <p className="text-[0.98rem] text-[var(--text-muted)] leading-relaxed mb-7 max-w-2xl">
              We handle your <b className="text-gray-200 font-semibold">video editing</b> and{' '}
              <b className="text-gray-200 font-semibold">lead generation</b> so you can focus on closing deals.
              From raw footage to qualified prospects reaching out to book calls with you.
            </p>

            <div className="flex items-center gap-6 text-sm text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-video rounded-3xl bg-gradient-to-br from-[rgba(99,102,241,0.2)] to-[rgba(34,211,238,0.2)] border border-[rgba(148,163,184,0.3)] shadow-[0_20px_50px_rgba(15,23,42,0.8)] overflow-hidden backdrop-blur-sm">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 flex items-center justify-center shadow-[0_12px_32px_rgba(37,99,235,0.7)] cursor-pointer hover:scale-110 transition-transform duration-300">
                  <Play className="w-8 h-8 text-[#020617] ml-1" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(15,23,42,0.4)] to-[rgba(15,23,42,0.6)]"></div>
            </div>

            <div className="absolute -bottom-4 -right-4 px-4 py-3 rounded-2xl bg-[rgba(15,23,42,0.95)] border border-[rgba(148,163,184,0.3)] shadow-[0_12px_30px_rgba(15,23,42,0.7)] backdrop-blur-md">
              <div className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
                10x
              </div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                More Calls
              </div>
            </div>

            <div className="absolute -top-4 -left-4 px-4 py-3 rounded-2xl bg-[rgba(15,23,42,0.95)] border border-[rgba(148,163,184,0.3)] shadow-[0_12px_30px_rgba(15,23,42,0.7)] backdrop-blur-md">
              <div className="text-3xl font-extrabold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                30+
              </div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                Videos/Month
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
