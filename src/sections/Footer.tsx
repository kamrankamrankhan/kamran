import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Heart } from 'lucide-react';

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate footer content
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative py-16 bg-black border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Name */}
          <h2
            ref={nameRef}
            className="text-3xl sm:text-4xl font-bold mb-2 animate-gradient-flow"
            style={{
              background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #6366f1)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Kamran Khan
          </h2>

          {/* Title */}
          <p className="text-gray-500 mb-8">DevOps Engineer</p>

          {/* Copyright */}
          <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
            <span>&copy; {new Date().getFullYear()} Kamran Khan. All rights reserved.</span>
          </div>

          {/* Built With */}
          <div className="flex items-center justify-center gap-1 text-xs text-gray-700 mt-4">
            <span>Built with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>using React & Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
