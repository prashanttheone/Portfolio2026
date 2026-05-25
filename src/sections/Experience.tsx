import { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
}

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const experiences: ExperienceItem[] = [
    {
      role: 'Android & Full-Stack Developer',
      company: 'Adeptek Innovations Private Limited',
      period: '04/2025 - Present',
      location: 'Bangalore',
      description: 'Developed Aurali using React Native, Firebase, Node.js, and Gemini with custom embeddings, vector search, and contextual LLM pipelines. Built unified FCM + SMTP notification infra. Enhanced Fasstays flight/hotel app by resolving navigation faults and async race conditions. Delivered modular Express.js APIs with JWT auth and CI/CD automation.',
    },
    {
      role: 'Full Stack & React Native Developer',
      company: 'Maitretech Solutions',
      period: '03/2024 - 04/2025',
      location: 'Bhopal',
      description: 'Built multi-tenant School ERP using Next.js, PostgreSQL, Prisma, and Node.js. Designed secure REST APIs with transaction-safe workflows and optimized query paths. Delivered fast SSR/CSR institutional portals using Next.js and Tailwind.',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-24 lg:py-32 bg-dark relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-coral/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div 
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <p className="text-coral font-medium mb-4">Career Path</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-white mb-4">
            Work Experience
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey and the companies I've had the pleasure to work with
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div 
            className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-coral via-coral-light to-transparent transition-all duration-1500 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '500ms' }}
          />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className={`relative transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                }`}
                style={{ transitionDelay: `${index * 200 + 300}ms` }}
              >
                <div className={`md:flex items-start ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-coral rounded-full border-4 border-dark shadow-glow" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-dark-card border border-white/5 rounded-2xl p-6 hover:border-coral/20 transition-all duration-300">
                      {/* Role */}
                      <h3 className="font-heading text-xl font-semibold text-white mb-1">
                        {exp.role}
                      </h3>

                      {/* Company */}
                      <div className={`flex items-center gap-2 mb-3 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                        <Briefcase className="w-4 h-4 text-coral" />
                        <span className="text-coral font-medium">{exp.company}</span>
                      </div>

                      {/* Meta Info */}
                      <div className={`flex flex-wrap gap-4 text-sm text-gray-500 mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
