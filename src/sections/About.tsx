import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '7+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '99.9%', label: 'Uptime Achieved' },
  { value: '24/7', label: 'Monitoring' },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate content on scroll
      gsap.fromTo(
        contentRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Animate image with 3D effect
      gsap.fromTo(
        imageRef.current,
        { rotateY: -30, opacity: 0, x: 50 },
        {
          rotateY: 0,
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Animate stats
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        gsap.fromTo(
          statItems,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      // 3D tilt effect on image
      const image = imageRef.current;
      if (image) {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = image.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const mouseX = e.clientX;
          const mouseY = e.clientY;

          const tiltX = ((mouseY - centerY) / (rect.height / 2)) * 10;
          const tiltY = ((centerX - mouseX) / (rect.width / 2)) * 10;

          gsap.to(image, {
            rotateX: tiltX,
            rotateY: tiltY,
            duration: 0.3,
            ease: 'power2.out',
          });
        };

        const handleMouseLeave = () => {
          gsap.to(image, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: 'power2.out',
          });
        };

        image.addEventListener('mousemove', handleMouseMove);
        image.addEventListener('mouseleave', handleMouseLeave);

        return () => {
          image.removeEventListener('mousemove', handleMouseMove);
          image.removeEventListener('mouseleave', handleMouseLeave);
        };
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div ref={contentRef} className="order-2 lg:order-1">
            <span className="section-label mb-4 block">About Me</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Experienced DevOps Engineer &{' '}
              <span className="gradient-text">Full-Stack Developer</span>
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Experienced DevOps Engineer and Full-Stack Developer with 7 years
                of hands-on experience in designing, implementing, and maintaining
                DevOps processes and tools.
              </p>
              <p>
                Proficient in AWS and Azure cloud platforms. Skilled in EKS, ECS,
                EC2, Grafana monitoring, Jenkins, GitHub Actions, and GitLab CI/CD.
                Strong background in React, Node.js, cloud-native technologies, and
                proven success in managing complex projects.
              </p>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="stat-item glass-card p-4 text-center group hover:bg-white/[0.06] transition-all duration-300"
                >
                  <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1 group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div
              ref={imageRef}
              className="relative"
              style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
            >
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-3xl blur-2xl opacity-50" />
              
              {/* Image Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden gradient-border">
                <img
                  src="/kamran.png"
                  alt="Kamran Khan"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 border border-indigo-500/30 rounded-lg" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-indigo-500/10 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
