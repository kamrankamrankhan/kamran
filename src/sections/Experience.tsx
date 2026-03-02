import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GitBranch,
  Cloud,
  BarChart3,
  Settings,
  Container,
  Server,
  FileCode,
  Shield,
  Gauge,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    icon: GitBranch,
    title: 'CI/CD Pipeline Optimization',
    description:
      'Designed and implemented CI/CD pipelines reducing deployment time by 30%.',
  },
  {
    icon: Cloud,
    title: 'Cloud Deployment Expertise',
    description:
      'Deployed apps on EKS, ECS, EC2, on-prem with high availability and fault tolerance.',
  },
  {
    icon: BarChart3,
    title: 'Monitoring & Observability',
    description: 'Integrated monitoring with Grafana for real-time insights.',
  },
  {
    icon: Settings,
    title: 'Infrastructure Automation',
    description:
      'Automated infra with Terraform, reducing manual efforts by 40%.',
  },
  {
    icon: Container,
    title: 'Kubernetes Management',
    description: 'Managed Kubernetes clusters ensuring scalability.',
  },
  {
    icon: Server,
    title: 'Multi-Cloud Proficiency',
    description: 'Worked with AWS (EC2, S3, IAM) & Azure services.',
  },
  {
    icon: FileCode,
    title: 'Infrastructure as Code',
    description: 'Implemented IaC with CloudFormation and ARM templates.',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'Defined security best practices with compliance.',
  },
  {
    icon: Gauge,
    title: 'Performance Testing',
    description: 'Conducted performance testing with JMeter, Gatling, Locust.',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Animate cards on scroll with stagger
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.experience-card');
        
        cards.forEach((card, index) => {
          // Entrance animation
          gsap.fromTo(
            card,
            { y: 80, opacity: 0, rotateX: -30, scale: 0.9 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              scale: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
              },
              delay: (index % 3) * 0.1,
            }
          );

          // Scroll-based parallax for each card
          gsap.to(card, {
            y: -20 * ((index % 2) + 1),
            ease: 'none',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });
      }

      // Progress bar animation
      ScrollTrigger.create({
        trigger: cardsRef.current,
        start: 'top 80%',
        end: 'bottom 50%',
        scrub: 1,
        onUpdate: (self) => {
          if (progressRef.current) {
            gsap.to(progressRef.current, {
              scaleX: self.progress,
              duration: 0.1,
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
        <div
          ref={progressRef}
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="section-label mb-4 block">Experience</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Professional <span className="gradient-text">Journey</span>
          </h2>
        </div>

        {/* Experience Grid */}
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ perspective: '1000px' }}
        >
          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className="experience-card glass-card p-6 group hover:bg-white/[0.06] transition-all duration-500 relative overflow-hidden"
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-all duration-500" />

              {/* Icon */}
              <div className="relative w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 group-hover:scale-110 transition-all duration-300">
                <exp.icon className="w-6 h-6 text-indigo-400" />
              </div>

              {/* Content */}
              <h3 className="relative text-lg font-semibold mb-2 group-hover:text-indigo-400 transition-colors duration-300">
                {exp.title}
              </h3>
              <p className="relative text-sm text-gray-400 leading-relaxed">
                {exp.description}
              </p>

              {/* Index Number */}
              <div className="absolute top-4 right-4 text-4xl font-bold text-white/5 group-hover:text-indigo-500/10 transition-colors duration-300">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
