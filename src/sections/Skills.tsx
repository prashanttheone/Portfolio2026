import { useEffect, useRef, useState } from 'react';
import { 
  Code2, 
  FileType, 
  Server, 
  Database, 
  Cloud, 
  Container, 
  Smartphone
} from 'lucide-react';

interface Skill {
  name: string;
  icon: React.ElementType;
  level: number;
  color: string;
}

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedLevels, setAnimatedLevels] = useState<number[]>([]);

  const skills: Skill[] = [
    { name: 'React / Next.js', icon: Code2, level: 92, color: '#ff5a65' },
    { name: 'React Native', icon: Smartphone, level: 90, color: '#ff5a65' },
    { name: 'JavaScript / TypeScript', icon: FileType, level: 90, color: '#ff5a65' },
    { name: 'Node.js / Express.js', icon: Server, level: 88, color: '#ff5a65' },
    { name: 'PostgreSQL / MongoDB', icon: Database, level: 85, color: '#ff5a65' },
    { name: 'Firebase / Firestore', icon: Database, level: 88, color: '#ff5a65' },
    { name: 'AWS / GCP', icon: Cloud, level: 80, color: '#ff5a65' },
    { name: 'Docker / CI/CD', icon: Container, level: 78, color: '#ff5a65' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate progress bars
          setTimeout(() => {
            setAnimatedLevels(skills.map(s => s.level));
          }, 500);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-24 lg:py-32 bg-dark relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-coral/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div 
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <p className="text-coral font-medium mb-4">My Expertise</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies I work with daily to build modern, scalable applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              data-track-card
              className={`group bg-dark-card border border-white/5 rounded-2xl p-6 hover:border-coral/30 transition-all duration-500 card-hover ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-coral/20 transition-colors duration-300">
                <skill.icon className="w-6 h-6 text-coral" />
              </div>

              {/* Skill Name */}
              <h3 className="font-heading font-semibold text-white mb-3">
                {skill.name}
              </h3>

              {/* Progress Bar */}
              <div className="relative">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">Proficiency</span>
                  <span className="text-coral font-medium">{skill.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-coral-light to-coral rounded-full transition-all duration-1500 ease-out"
                    style={{ 
                      width: isVisible ? `${animatedLevels[index] || 0}%` : '0%',
                      transitionDelay: `${index * 100 + 500}ms`
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div 
          className={`mt-16 text-center transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <p className="text-gray-500 mb-4">Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Redux Toolkit', 'Tailwind CSS', 'REST APIs', 'Supabase', 'Git / GitHub', 'Linux', 'Postman', 'Cloud Computing'].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-dark-card border border-white/10 rounded-full text-sm text-gray-400 hover:border-coral/30 hover:text-coral transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
