import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Cloud } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    title: 'AWS Certified DevOps Engineer',
    level: 'Professional',
    icon: Cloud,
    color: 'from-orange-500 to-yellow-500',
  },
  {
    title: 'Cloud Computing and Networking',
    level: 'Certification',
    icon: Award,
    color: 'from-indigo-500 to-purple-500',
  },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate certification cards
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.cert-card');
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: -50, rotateZ: -10, opacity: 0 },
            {
              y: 0,
              rotateZ: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
              },
              delay: index * 0.2,
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mb-4 block">Credentials</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Certifications</span>
          </h2>
        </div>

        {/* Certifications Grid */}
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto"
        >
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="cert-card glass-card p-8 group hover:bg-white/[0.06] transition-all duration-500 relative overflow-hidden"
            >
              {/* Gradient Border Effect */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r ${cert.color} rounded-xl`}
                style={{ padding: '1px', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${cert.color} p-[1px] mb-6`}>
                  <div className="w-full h-full rounded-xl bg-black flex items-center justify-center">
                    <cert.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors duration-300">
                  {cert.title}
                </h3>

                {/* Level */}
                <p className={`text-sm font-medium bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                  {cert.level}
                </p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                <div className={`w-full h-full bg-gradient-to-bl ${cert.color} rounded-tr-xl`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
