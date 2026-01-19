import { Upload, Edit3, Share2, Calendar } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Share Your Content',
    description: 'Send us your raw footage, podcasts, webinars, or any video content you want to repurpose.',
    step: '01'
  },
  {
    icon: Edit3,
    title: 'We Edit & Optimize',
    description: 'Our expert team transforms your content into engaging clips optimized for each platform.',
    step: '02'
  },
  {
    icon: Share2,
    title: 'Strategic Distribution',
    description: 'We distribute your content across targeted channels to reach qualified prospects.',
    step: '03'
  },
  {
    icon: Calendar,
    title: 'Activate Lead Flow',
    description: 'We onboard you by collecting your Ideal Client Profile and securing access to your X account. From there, we initate targeted outreach and manage engagement that converts qualified prospects into booked sales calls.',
    step: '04'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-b from-transparent via-[rgba(15,23,42,0.5)] to-transparent">
      <div className="container max-w-[var(--max-width)] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(15,23,42,0.85)] border border-[rgba(148,163,184,0.45)] mb-4">
            <span className="text-[0.7rem] uppercase tracking-[0.16em] font-semibold text-orange-400">
              Process
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            How It{' '}
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              Actually Works
            </span>
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
            A simple 4-step process that takes you from raw content to qualified sales calls.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[rgba(148,163,184,0.3)] to-transparent -translate-y-1/2 -z-10"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className="relative inline-flex mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-2xl blur-xl opacity-40"></div>
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[rgba(15,23,42,0.95)] to-[rgba(15,23,42,0.8)] border border-[rgba(148,163,184,0.3)] flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-cyan-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold">
                    {step.step}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 text-gray-100">{step.title}</h3>
                <p className="text-[var(--text-muted)] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="mailto:andrewratterman@gmail.com?subject=Request for Free Value Video"
            className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white font-semibold text-base shadow-[0_16px_35px_rgba(249,115,22,0.5)] hover:shadow-[0_20px_45px_rgba(249,115,22,0.7)] transition-all duration-300 hover:scale-105"
          >
            Request a Free Value Video
          </a>
        </div>
      </div>
    </section>
  );
}
