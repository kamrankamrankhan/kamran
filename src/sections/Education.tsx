import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate education card
      gsap.fromTo(
        cardRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Animate top border
      const border = cardRef.current?.querySelector('.top-border');
      if (border) {
        gsap.fromTo(
          border,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
            delay: 0.4,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mb-4 block">Education</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </div>

        {/* Education Card */}
        <div ref={cardRef} className="max-w-2xl mx-auto">
          <div className="glass-card p-8 sm:p-12 relative overflow-hidden group hover:bg-white/[0.06] transition-all duration-300">
            {/* Animated Top Border */}
            <div
              className="top-border absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 origin-left"
            />

            {/* Content */}
            <div className="relative z-10">
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors duration-300">
                <GraduationCap className="w-8 h-8 text-indigo-400" />
              </div>

              {/* Degree */}
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Bachelor of Science in{' '}
                <span className="gradient-text">Computer Science</span>
              </h3>

              {/* Institution */}
              <p className="text-lg text-gray-300 mb-4">
                Comsats University Islamabad
              </p>

              {/* Details */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>2017</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Islamabad, Pakistan</span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl" />
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
