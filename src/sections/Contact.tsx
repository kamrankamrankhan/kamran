import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Github, Linkedin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Custom Upwork Icon
const UpworkIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-6.963c-2.659 0-4.549 1.767-5.231 4.224-.453-1.097-1.774-4.217-2.37-5.607-.024-.057-.083-.094-.141-.094H7.062c-.054 0-.104.031-.127.08-.023.05-.016.109.018.152 1.534 2.034 3.672 5.553 4.232 6.622-.553 1.217-1.372 2.194-2.432 2.194-1.402 0-2.379-1.139-2.586-2.904-.009-.072-.069-.125-.141-.125H3.167c-.079 0-.144.064-.144.143 0 2.379 1.494 5.466 4.827 5.466 2.569 0 4.405-1.913 5.135-3.842.596 1.314 1.883 3.269 3.566 3.269 2.224 0 3.847-1.883 3.847-4.5 0-2.469-1.92-4.5-4.347-4.5z"/>
  </svg>
);

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'Gilgit, Pakistan',
    href: null,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+923499763379',
    href: 'tel:+923499763379',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'kamrankamrankhan825@gmail.com',
    href: 'mailto:kamrankamrankhan825@gmail.com',
  },
];

const socialLinks = [
  { icon: Github, href: 'https://github.com/kamrankamrankhan', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/kamran-khan-4a3908219/', label: 'LinkedIn' },
  { icon: UpworkIcon, href: 'https://www.upwork.com/freelancers/~0146a5dff31ea9e1dd?viewMode=1', label: 'Upwork', isCustom: true },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate content
      gsap.fromTo(
        contentRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Animate contact info items
      if (infoRef.current) {
        const items = infoRef.current.querySelectorAll('.contact-item');
        gsap.fromTo(
          items,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
            delay: 0.2,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-500/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <div ref={contentRef}>
            <span className="section-label mb-4 block">Get In Touch</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Let's <span className="gradient-text">Work Together</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              Have a project in mind? Let's discuss how I can help you build
              scalable infrastructure and seamless deployments.
            </p>

            {/* Contact Info */}
            <div ref={infoRef} className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="contact-item">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors duration-300">
                        <item.icon className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{item.label}</p>
                        <p className="text-gray-300 group-hover:text-white transition-colors duration-300">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{item.label}</p>
                        <p className="text-gray-300">{item.value}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Social & CTA */}
          <div className="flex flex-col justify-center">
            <div className="glass-card p-8 sm:p-10">
              <h3 className="text-xl font-semibold mb-6">
                Connect with me on social media
              </h3>

              {/* Social Links */}
              <div className="flex gap-4 mb-8">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon w-12 h-12"
                    aria-label={social.label}
                  >
                    {social.isCustom ? <social.icon /> : <social.icon size={22} />}
                  </a>
                ))}
              </div>

              {/* CTA */}
              <div className="border-t border-white/10 pt-8">
                <p className="text-gray-400 mb-4">
                  Ready to start your next project?
                </p>
                <a href="mailto:kamrankamrankhan825@gmail.com" className="btn-primary inline-block">
                  Send Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
