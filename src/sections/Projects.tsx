import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Code2, Cloud } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const devProjects = [
  {
    title: 'E-Commerce Platform',
    tech: ['React', 'Node.js', 'MongoDB'],
    description: 'Full-stack e-commerce with CI/CD on AWS.',
    icon: Code2,
  },
  {
    title: 'Task Management Dashboard',
    tech: ['React', 'TypeScript'],
    description: 'Real-time task app with PostgreSQL & K8s.',
    icon: Code2,
  },
  {
    title: 'Real-time Chat App',
    tech: ['Socket.io', 'React', 'Node.js'],
    description: 'Messaging app deployed on AWS ECS.',
    icon: Code2,
  },
];

const devopsProjects = [
  {
    title: 'WordPress Deployment on AWS',
    tech: ['ECS/EC2'],
    description: 'Scalable, HA WordPress infra with CI/CD.',
    icon: Cloud,
  },
  {
    title: 'Microservices Migration',
    tech: ['Kubernetes', 'Istio', 'ELK', 'Prometheus'],
    description: 'Migrated monolith to K8s microservices.',
    icon: Cloud,
  },
  {
    title: 'Infrastructure as Code',
    tech: ['Terraform', 'Ansible', 'GitOps'],
    description: 'Automated AWS infra with GitOps workflow.',
    icon: Cloud,
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const devCardsRef = useRef<HTMLDivElement>(null);
  const devopsCardsRef = useRef<HTMLDivElement>(null);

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

      // Animate dev project cards
      if (devCardsRef.current) {
        const cards = devCardsRef.current.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: 100, opacity: 0, rotateX: -40, scale: 0.8 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              scale: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
              },
              delay: index * 0.15,
            }
          );

          // Parallax effect
          gsap.to(card, {
            y: -30,
            ease: 'none',
            scrollTrigger: {
              trigger: devCardsRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });
      }

      // Animate DevOps project cards
      if (devopsCardsRef.current) {
        const cards = devopsCardsRef.current.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: 100, opacity: 0, rotateX: -40, scale: 0.8 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              scale: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
              },
              delay: index * 0.15,
            }
          );

          // Parallax effect with offset
          gsap.to(card, {
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: devopsCardsRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });
      }

      // 3D tilt effect on cards
      const allCards = document.querySelectorAll('.project-card');
      allCards.forEach((card) => {
        const handleMouseMove = (e: Event) => {
          const mouseEvent = e as MouseEvent;
          const rect = (card as HTMLElement).getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const mouseX = mouseEvent.clientX;
          const mouseY = mouseEvent.clientY;

          const tiltX = ((mouseY - centerY) / (rect.height / 2)) * 12;
          const tiltY = ((centerX - mouseX) / (rect.width / 2)) * 12;

          gsap.to(card, {
            rotateX: tiltX,
            rotateY: tiltY,
            translateZ: 30,
            duration: 0.3,
            ease: 'power2.out',
          });
        };

        const handleMouseLeave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            translateZ: 0,
            duration: 0.5,
            ease: 'power2.out',
          });
        };

        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="section-label mb-4 block">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        {/* Development Projects */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-indigo-400" />
            Development Projects
          </h3>
          <div
            ref={devCardsRef}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{ perspective: '1200px' }}
          >
            {devProjects.map((project) => (
              <div
                key={project.title}
                className="project-card glass-card p-6 group cursor-pointer relative overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Icon */}
                <div className="relative w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors duration-300">
                  <project.icon className="w-5 h-5 text-indigo-400" />
                </div>

                {/* Content */}
                <h4 className="relative text-lg font-semibold mb-2 group-hover:text-indigo-400 transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="relative text-sm text-gray-400 mb-4">{project.description}</p>

                {/* Tech Stack */}
                <div className="relative flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-400 group-hover:bg-indigo-500/10 group-hover:text-indigo-300 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link Icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <ExternalLink className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DevOps Projects */}
        <div>
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Cloud className="w-5 h-5 text-indigo-400" />
            DevOps Projects
          </h3>
          <div
            ref={devopsCardsRef}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{ perspective: '1200px' }}
          >
            {devopsProjects.map((project) => (
              <div
                key={project.title}
                className="project-card glass-card p-6 group cursor-pointer relative overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Icon */}
                <div className="relative w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors duration-300">
                  <project.icon className="w-5 h-5 text-indigo-400" />
                </div>

                {/* Content */}
                <h4 className="relative text-lg font-semibold mb-2 group-hover:text-indigo-400 transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="relative text-sm text-gray-400 mb-4">{project.description}</p>

                {/* Tech Stack */}
                <div className="relative flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-400 group-hover:bg-indigo-500/10 group-hover:text-indigo-300 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link Icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <ExternalLink className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
