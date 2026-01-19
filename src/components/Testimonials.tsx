import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import img1 from '../assets/img_1752.jpeg';
import img2 from '../assets/img_1753.jpeg';
import img3 from '../assets/img_1755.png';
import vinceImg from '../assets/img_1758.png';
import catherineImg from '../assets/img_1759.png';
import gregImg from '../assets/img_1760.png';

const testimonials = [
  {
    id: 1,
    name: 'Vince Kelvin',
    title: 'International Dating Coach & Personal Development Mentor',
    image: vinceImg,
    text: 'The reason I love working with Booked Call is that HE IS THE REAL DEAL! He loves what he does, and he is not only talented, but fast, efficient, and thorough! He\'s both super pleasant and professional, non-emotional or attached, easy to adapt, and flexible! So many come and go, are so sensitive and forget that you are paying and they just want a quick buck. So how refreshing, Booked Call, is perfect for those who mean business, love to create, don\'t want the drama, but want dream social media results.',
    rating: 5
  },
  {
    id: 2,
    name: 'Greg Lawrence',
    title: 'Transformational Coach & Psychedelic Integration Specialist',
    image: gregImg,
    text: 'Working with Drew has made my social media life much easier. I can hand him a raw video file and trust him to turn out a quality, edited video that\'s formatted correctly and hits all the right points. My Instagram engagement as definitely increased since I started using Booked Call.',
    rating: 5
  },
  {
    id: 3,
    name: 'Catherine Auman',
    title: 'Bestselling Author & Renowned Tantra Therapist',
    image: catherineImg,
    text: 'Drew\'s videos have grown my Instagram by thousands of followers. He\'s creative, easy to work with, delivers on time, and brings a drama free experience I really appreciate. My engagement and growth have skyrocketed thanks to his content.',
    rating: 5
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-400 rounded-full blur-[150px]"></div>
      </div>

      <div className="container max-w-[var(--max-width)] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(15,23,42,0.85)] border border-[rgba(148,163,184,0.45)] mb-4">
            <span className="text-[0.7rem] uppercase tracking-[0.16em] font-semibold text-green-400">
              Social Proof
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Loved by{' '}
            <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              Creators & Entrepreneurs
            </span>
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
            See what our clients have to say about transforming their content into booked calls.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[rgba(99,102,241,0.1)] to-[rgba(34,211,238,0.1)] border border-[rgba(99,102,241,0.3)] rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_rgba(15,23,42,0.8)]">
            <div className="mb-6">
              <div className="flex gap-1.5 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-xl md:text-2xl leading-relaxed text-gray-100 mb-8 font-medium">
                "{currentTestimonial.text}"
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[rgba(99,102,241,0.5)]">
                  <img
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-gray-100">{currentTestimonial.name}</div>
                  <div className="text-sm text-[var(--text-muted)]">{currentTestimonial.title}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-[rgba(99,102,241,0.2)] border border-[rgba(99,102,241,0.4)] hover:bg-[rgba(99,102,241,0.3)] transition-all duration-300 flex items-center justify-center text-indigo-400 hover:text-indigo-300"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 hover:shadow-[0_8px_20px_rgba(99,102,241,0.6)] transition-all duration-300 flex items-center justify-center text-[#020617]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-gradient-to-r from-indigo-500 to-cyan-400 w-6'
                      : 'bg-[rgba(148,163,184,0.3)] hover:bg-[rgba(148,163,184,0.5)]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-1 gap-4 max-w-md mx-auto">
            {[
              { icon: '📈', label: '3x Average Engagement Increase' }
            ].map((stat, index) => (
              <div
                key={index}
                className="p-4 rounded-2xl bg-[rgba(15,23,42,0.85)] border border-[rgba(148,163,184,0.2)] text-center hover:border-[rgba(148,163,184,0.4)] transition-all duration-300"
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-sm font-semibold text-gray-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
