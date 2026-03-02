import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    name: 'DevOps Tools',
    skills: [
      'Jenkins',
      'GitLab CI',
      'AWS CodePipeline',
      'GitHub Actions',
      'Docker',
      'Kubernetes',
      'Terraform',
      'Ansible',
      'Helm',
    ],
  },
  {
    name: 'Cloud Platforms',
    skills: ['AWS', 'Azure'],
  },
  {
    name: 'Monitoring',
    skills: ['Grafana', 'Prometheus', 'ELK', 'Splunk'],
  },
  {
    name: 'Languages',
    skills: ['Bash', 'Python', 'PowerShell', 'JavaScript', 'TypeScript', 'Node.js'],
  },
  {
    name: 'Frontend',
    skills: ['React', 'HTML', 'CSS', 'Redux'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express.js', 'GraphQL'],
  },
  {
    name: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    name: 'Operating Systems',
    skills: ['Linux (Ubuntu, CentOS, RHEL)', 'Windows Server'],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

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

      // Animate category headers
      const headers = document.querySelectorAll('.skill-category-header');
      headers.forEach((header, index) => {
        gsap.fromTo(
          header,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
            },
            delay: index * 0.1,
          }
        );
      });

      // Animate skill tags with wave effect
      const tags = document.querySelectorAll('.skill-tag-item');
      tags.forEach((tag, index) => {
        gsap.fromTo(
          tag,
          { scale: 0, rotate: -20, y: 30 },
          {
            scale: 1,
            rotate: 0,
            y: 0,
            duration: 0.4,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: tag,
              start: 'top 95%',
            },
            delay: (index % 5) * 0.05,
          }
        );
      });

      // Parallax effect for categories
      if (categoriesRef.current) {
        const categories = categoriesRef.current.querySelectorAll('.skill-category');
        categories.forEach((category, index) => {
          gsap.to(category, {
            y: -15 * ((index % 2) + 1),
            ease: 'none',
            scrollTrigger: {
              trigger: categoriesRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="section-label mb-4 block">Expertise</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div ref={categoriesRef} className="grid sm:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div key={category.name} className="skill-category">
              {/* Category Header */}
              <h3 className="skill-category-header text-lg font-semibold mb-4 flex items-center gap-2 group">
                <span className="w-2 h-2 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform duration-300" />
                <span className="group-hover:text-indigo-400 transition-colors duration-300">
                  {category.name}
                </span>
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className="skill-tag-item skill-tag cursor-default"
                    style={{
                      animationDelay: `${(catIndex * 5 + skillIndex) * 50}ms`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
