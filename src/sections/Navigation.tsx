import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackButtonClick } from '../utils/analytics';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
            ? 'bg-dark/90 backdrop-blur-lg border-b border-white/5'
            : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="font-heading text-xl font-bold text-white hover:text-coral transition-colors duration-300"
            >
              PK<span className="text-coral">.</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-gray-300 hover:text-coral transition-colors duration-300 text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}
              <Button
                variant="outline"
                className="border-coral/50 text-coral hover:bg-coral/10 font-medium px-5 py-2 rounded-lg transition-all duration-300"
                asChild
              >
                <a href="/Prashant-Dev-08-2026.pdf" download="Prashant-Dev-08-2026.pdf" onClick={() => trackButtonClick('Resume Desktop', 'Navigation')}>
                  <Download className="w-4 h-4 mr-2" />
                  Resume
                </a>
              </Button>
              <Button
                className="btn-gradient text-white font-medium px-6 py-2 rounded-lg hover:brightness-110 transition-all duration-300"
                asChild
              >
                <a href="#contact" onClick={(e) => { handleNavClick(e, '#contact'); trackButtonClick('Hire Me Desktop', 'Navigation'); }}>
                  Hire Me
                </a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-dark/95 backdrop-blur-lg"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Content */}
        <div className="relative h-full flex flex-col items-center justify-center gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`font-heading text-2xl font-semibold text-white hover:text-coral transition-all duration-300 ${isMobileMenuOpen
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
                }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
          <Button
            className={`btn-gradient text-white font-medium px-8 py-3 rounded-xl hover:brightness-110 transition-all duration-300 mt-4 ${isMobileMenuOpen
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
              }`}
            style={{ transitionDelay: '250ms' }}
            asChild
          >
            <a href="/Prashant-Dev-08-2026.pdf" download="Prashant-Dev-08-2026.pdf" onClick={() => trackButtonClick('Resume Mobile', 'Navigation')}>
              <Download className="w-4 h-4 mr-2" />
              Resume
            </a>
          </Button>
          <Button
            className={`btn-gradient text-white font-medium px-8 py-3 rounded-xl hover:brightness-110 transition-all duration-300 mt-2 ${isMobileMenuOpen
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
              }`}
            style={{ transitionDelay: '300ms' }}
            asChild
          >
            <a href="#contact" onClick={(e) => { handleNavClick(e, '#contact'); trackButtonClick('Hire Me Mobile', 'Navigation'); }}>
              Hire Me
            </a>
          </Button>
        </div>
      </div>
    </>
  );
};

export default Navigation;
