import { useState, useEffect, useRef } from 'react';
import { X, AlignRight, Sun, Moon, Globe } from 'lucide-react';
import gsap from 'gsap';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    // Initial nav slide down animation
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.2 }
      );
    }
  }, []);

  const toggleMenu = (open: boolean) => {
    setIsMobileMenuOpen(open);
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  return (
    <>
      {/* Mobile Nav Overlay */}
      <div
        className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-[70] flex flex-col items-center justify-center transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        id="mobile-nav-overlay"
      >
        <button
          className="absolute top-6 right-6 text-3xl text-text-secondary hover:text-text-primary transition-colors"
          onClick={() => toggleMenu(false)}
          id="closeMobileMenu"
        >
          <X size={32} />
        </button>
        <div className="flex flex-col items-center gap-10 text-2xl font-medium tracking-wide text-text-primary">
          <a className="hover:text-text-primary/70 transition-colors" href="#home" onClick={() => toggleMenu(false)}>{t('nav.home')}</a>
          <a className="hover:text-text-primary/70 transition-colors" href="#about" onClick={() => toggleMenu(false)}>{t('nav.about')}</a>
          <a className="hover:text-text-primary/70 transition-colors" href="#skills" onClick={() => toggleMenu(false)}>{t('nav.skills')}</a>
          <a className="hover:text-text-primary/70 transition-colors" href="#projects" onClick={() => toggleMenu(false)}>{t('nav.projects')}</a>
          <a className="hover:text-text-primary/70 transition-colors" href="#contact" onClick={() => toggleMenu(false)}>{t('nav.contact')}</a>
        </div>
      </div>

      {/* BEGIN: Navigation */}
      <nav ref={navRef} className="fixed top-0 left-0 w-full z-60 glass-nav h-16 transition-all duration-300" id="mainNav">
        <div className="max-w-6xl mx-auto px-6 md:px-8 h-full flex items-center justify-between">
          <div className="text-text-primary font-semibold text-lg tracking-tight flex items-center gap-2">
            ILHAM<span className="text-text-primary/50 font-normal">.SYS</span>
          </div>
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
            <a className="hover:text-text-primary transition-colors" href="#home">{t('nav.home')}</a>
            <a className="hover:text-text-primary transition-colors" href="#about">{t('nav.about')}</a>
            <a className="hover:text-text-primary transition-colors" href="#skills">{t('nav.skills')}</a>
            <a className="hover:text-text-primary transition-colors" href="#projects">{t('nav.projects')}</a>
            <a className="hover:text-text-primary transition-colors" href="#contact">{t('nav.contact')}</a>
            
            {/* Toggles */}
            <div className="flex items-center gap-4 border-l border-border pl-4">
              <button 
                onClick={toggleTheme} 
                className="text-text-secondary hover:text-text-primary transition-colors focus:outline-none"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button 
                onClick={toggleLanguage} 
                className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors focus:outline-none text-xs font-semibold"
                aria-label="Toggle Language"
              >
                <Globe size={16} />
                {language === 'en' ? 'ENG' : 'IND'}
              </button>
            </div>
          </div>
          
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme} 
              className="text-text-secondary hover:text-text-primary transition-colors focus:outline-none"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={toggleLanguage} 
              className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors focus:outline-none text-xs font-semibold"
            >
              <Globe size={18} />
              {language === 'en' ? 'EN' : 'ID'}
            </button>
            <button
              className="text-text-secondary hover:text-text-primary transition-colors"
              onClick={() => toggleMenu(true)}
              id="mobileMenuBtn"
            >
              <AlignRight size={24} />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
