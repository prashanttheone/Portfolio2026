import { useEffect, useRef, useState } from 'react';
import { Code2, Users, Smartphone } from 'lucide-react';
import { trackSectionView } from '../utils/analytics';

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          trackSectionView('About');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Smartphone, value: '5+', label: 'Play Store Apps' },
    { icon: Code2, value: '40+', label: 'Projects Delivered' },
    { icon: Users, value: '15k+', label: 'Active Users' },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 lg:py-32 bg-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div 
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-24'
            }`}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] max-w-md mx-auto lg:mx-0">
                <img
                  src="/profile.jpg"
                  alt="Prashant Kumar"
                  className="w-full h-full object-cover"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-coral/20 rounded-full blur-3xl" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-coral-light/20 rounded-full blur-2xl" />
              
              {/* Experience Badge */}
              <div className="absolute bottom-8 right-0 lg:-right-8 bg-dark-card border border-white/10 rounded-2xl p-4 shadow-xl">
                <p className="text-3xl font-heading font-bold text-coral">2+</p>
                <p className="text-sm text-gray-400">Years of<br/>Experience</p>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div 
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-24'
            }`}
          >
            {/* Section Label */}
            <p className="text-coral font-medium mb-4">About Me</p>
            
            {/* Heading */}
            <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-white mb-6">
              Crafting Digital<br/>
              <span className="gradient-text-accent">Experiences</span>
            </h2>
            
            {/* Description */}
            <div className="space-y-4 text-gray-400 leading-relaxed mb-10">
              <p>
                I'm a Full-Stack React Native Developer with hands-on experience building 
                production-grade mobile and web applications. In my short professional career, 
                I have successfully launched <span className="gradient-text-accent font-semibold">5+ apps on the Play Store</span>, built more than <span className="gradient-text-accent font-semibold">10+ SaaS, 
                ERP, and CMS platforms</span>, and developed over <span className="gradient-text-accent font-semibold">30 individual websites</span>.
              </p>
              <p>
                My applications collectively serve over <span className="gradient-text-accent font-semibold">15,000 active users</span>. I specialize in 
                scalable architecture, clean code, and delivering end-to-end solutions — from 
                designing database schemas to deploying CI/CD pipelines. I thrive in fast-paced 
                environments and love solving complex engineering challenges.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`text-center transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${400 + index * 200}ms` }}
                >
                  <stat.icon className="w-6 h-6 text-coral mx-auto mb-2" />
                  <p className="text-2xl lg:text-3xl font-heading font-bold text-white mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
