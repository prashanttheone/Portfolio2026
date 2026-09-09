import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackSectionView, trackProjectInteraction } from '../utils/analytics';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const projects: Project[] = [
    {
      title: 'Aurali — AI Conversational System',
      description: 'LLM-driven conversational engine with embeddings, semantic search, contextual memory graphs, real-time voice-to-text transcription, and event-driven FCM notification workflows.',
      image: '/project-ai.jpg',
      tags: ['React Native', 'Firebase', 'Node.js', 'Gemini', 'Embeddings'],
      liveUrl: 'https://app.aurali.co',
    },
    {
      title: 'Waqin ERP — Multi-Tenant SaaS',
      description: 'A comprehensive multi-tenant SaaS ERP platform enabling business owners to manage any category of business, seamlessly handle end-user customers, and organize team data securely.',
      image: '/waqinai.png',
      tags: ['SaaS', 'ERP', 'Multi-Tenant', 'Next.js', 'Node.js'],
    },
    {
      title: 'Vidya Setu School ERP & CMS',
      description: 'Multi-school management platform handling attendance, content, exams, fee payments, and payroll. Available on web and app.',
      image: '/VidyaSetu.png',
      tags: ['ERP', 'CMS', 'Android', 'Web'],
      liveUrl: 'https://play.google.com/store/apps/details?id=com.erpvidyasetu.app',
    },
    {
      title: 'VisionBooks Publisher — E-commerce + ERP',
      description: 'End-to-end e-commerce platform with CMS, product management, cart, checkout, order lifecycle, and delivery workflows with SMS, WhatsApp, and email notifications. Used by 10K+ customers.',
      image: '/visionHealthscience.png',
      tags: ['Next.js', 'Node.js', 'CMS', 'Payments', 'Notifications'],
      liveUrl: 'https://www.visionbookspublisher.com/',
      
    },
    {
      title: 'Waqyo — AI-Powered Performance Marketing',
      description: 'Waqyo connects your advertising, social conversations, leads, sales, CRM and ERP into one intelligent growth engine, so every campaign, conversation, and rupee feeds one decision. Seamlessly manage WhatsApp Business, Instagram, and Facebook Messenger.',
      image: '/wayo_whatsapp.png',
      tags: ['Next.js', 'Nest.js', 'PostgreSQL', 'Meta Tech Provider', 'LangChain', 'Vector Workflow'],
      liveUrl: 'https://waqyo.com/',
    },
    {
      title: 'Vision Sales App Tracking',
      description: 'Employee offline/online application for checking route records and managing Vision sales.',
      image: '/Vision.png',
      tags: ['Android', 'Sales Tracking', 'Offline First'],
      liveUrl: 'https://play.google.com/store/apps/details?id=com.visionbookspublisher.salesapp',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          trackSectionView('Projects');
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
      id="projects"
      className="py-24 lg:py-32 bg-dark relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <p className="text-coral font-medium mb-4">Portfolio</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Some of my recent work that showcases my skills and expertise
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              data-track-card
              className={`group bg-dark-card border border-white/5 rounded-3xl overflow-hidden hover:border-coral/20 transition-all duration-500 card-hover ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover image-hover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent opacity-60" />
                
                {/* Hover Actions */}
                <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  {project.liveUrl && (
                    <Button
                      size="sm"
                      className="btn-gradient text-white"
                      asChild
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackProjectInteraction(project.title, project.liveUrl?.includes('play.google.com') ? 'Playstore' : 'Live Demo')}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {project.liveUrl.includes('play.google.com') ? 'View on Playstore' : 'Live Demo'}
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/10"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackProjectInteraction(project.title, 'Github Code')}>
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-white mb-2 group-hover:text-coral transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
