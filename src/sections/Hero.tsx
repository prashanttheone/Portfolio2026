import { useEffect, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackSectionView, trackButtonClick } from '../utils/analytics';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (content) {
      content.style.opacity = '1';
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackSectionView('Hero');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 gradient-bg animate-gradient" />
      
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative mt-20 z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto opacity-0 transition-opacity duration-1000"
      >
        {/* Greeting */}
        <p className="text-coral font-medium text-lg mb-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Hello, I'm
        </p>

        {/* Name */}
        <h1 
          className="font-heading text-5xl sm:text-6xl md:text-7xl font-semibold text-white mb-4 animate-slide-in-bottom"
          style={{ animationDelay: '0.4s' }}
        >
          Prashant Kumar
        </h1>

        {/* Title */}
        <h2 
          className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold gradient-text-accent mb-6 animate-slide-in-bottom"
          style={{ animationDelay: '0.6s' }}
        >
          Full-Stack Developer 
         </h2>

        {/* Description */}
        <div 
          className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in space-y-3"
          style={{ animationDelay: '0.8s' }}
        >
          <p>
            Full-stack engineer experienced in building <span className="text-coral font-medium tech-glow">AI-powered platforms</span>, multi-tenant <span className="text-coral font-medium tech-glow">SaaS</span>, <span className="text-coral font-medium tech-glow">eCommerce</span>, and quick-commerce solutions using <span className="text-white font-semibold">Flutter</span>, <span className="text-white font-semibold">Next.js</span>, <span className="text-white font-semibold">Node.js</span>, and <span className="text-white font-semibold">LangChain</span>.
          </p>
          <p>
            Skilled in scalable <span className="text-coral font-medium tech-glow">cloud architecture</span>, automation systems, <span className="text-white font-semibold">SSO</span> integrations, and production-grade applications with <span className="text-white font-semibold">Amazon Web Services</span>, <span className="text-white font-semibold">Google Cloud</span>, <span className="text-white font-semibold">Firebase</span>, and <span className="text-white font-semibold">Docker</span>.
          </p>
          <p>
            Passionate about transforming complex business ideas into intelligent, high-performance digital products built to scale globally.
          </p>
        </div>

        {/* CTA Buttons */}
        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-in-bottom"
          style={{ animationDelay: '1s' }}
        >
          <Button
            onClick={() => { scrollToProjects(); trackButtonClick('View My Work', 'Hero'); }}
            className="btn-gradient text-white font-medium px-8 py-6 text-lg rounded-xl hover:brightness-110 transition-all duration-300 hover:scale-[1.02]"
          >
            View My Work
          </Button>
          <Button
            onClick={() => { scrollToContact(); trackButtonClick('Get In Touch', 'Hero'); }}
            variant="outline"
            className="border-white/30 text-white font-medium px-8 py-6 text-lg rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]"
          >
            Get In Touch
          </Button>
        </div>

        {/* Social Links */}
        <div 
          className="flex justify-center gap-6 animate-fade-in"
          style={{ animationDelay: '1.2s' }}
        >
          <a 
            href="https://github.com/Prashanttheone1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-coral transition-colors duration-300"
          >
            <Github className="w-6 h-6" />
          </a>
          <a 
            href="https://www.linkedin.com/in/prashant-kumar-461911237" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-coral transition-colors duration-300"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a 
            href="mailto:kumarprashantyadav12@gmail.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-coral transition-colors duration-300"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="w-6 h-6 text-gray-500" />
      </div>
    </section>
  );
};

export default Hero;
