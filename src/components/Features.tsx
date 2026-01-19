import { Video, Users, Target, Clock } from 'lucide-react';

const features = [
  {
    icon: Video,
    title: 'Professional Video Editing',
    description: 'Transform raw footage into engaging, polished content that captures attention and drives action.',
    gradient: 'from-indigo-500 to-purple-600'
  },
  {
    icon: Users,
    title: 'Lead Generation',
    description: 'Reach qualified prospects actively looking for solutions in your niche with targeted campaigns.',
    gradient: 'from-cyan-400 to-blue-500'
  },
  {
    icon: Target,
    title: 'Targeted Distribution',
    description: 'Your content reaches the right audience on the right platforms at the right time.',
    gradient: 'from-green-400 to-emerald-600'
  },
  {
    icon: Clock,
    title: 'Save 20+ Hours/Week',
    description: 'Focus on what you do best - closing deals. We handle the content creation and distribution.',
    gradient: 'from-violet-500 to-purple-600'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-[120px]"></div>
      </div>

      <div className="container max-w-[var(--max-width)] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(15,23,42,0.85)] border border-[rgba(148,163,184,0.45)] mb-4">
            <span className="text-[0.7rem] uppercase tracking-[0.16em] font-semibold text-cyan-400">
              Features
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Scale Your Business
            </span>
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
            A complete solution for content creators and entrepreneurs looking to convert their expertise into booked calls.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-3xl bg-[rgba(15,23,42,0.85)] border border-[rgba(148,163,184,0.2)] hover:border-[rgba(148,163,184,0.4)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(15,23,42,0.8)] hover:scale-[1.02]"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-100">{feature.title}</h3>
              <p className="text-[var(--text-muted)] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
