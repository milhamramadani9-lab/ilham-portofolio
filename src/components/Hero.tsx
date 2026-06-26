import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!titleRef.current) return;

    // Split text for animation
    const splitTitle = new SplitType(titleRef.current, { types: 'words, chars' });

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Initial load animations
    tl.fromTo(
      imageRef.current,
      { scale: 1.05, opacity: 0, filter: 'blur(10px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.5, delay: 0.1 }
    )
    .fromTo(
      splitTitle.chars,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.04 },
      "-=1.2"
    )
    .fromTo(
      [subtitleRef.current, descRef.current],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2 },
      "-=0.8"
    )
    .fromTo(
      buttonsRef.current?.children || [],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
      "-=0.8"
    );

    // Floating animation for image
    gsap.to(imageWrapperRef.current, {
      y: -15,
      duration: 3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    // Cleanup
    return () => {
      splitTitle.revert();
    };
  }, []);

  return (
    <main ref={containerRef} className="relative pt-32 pb-24 min-h-[90vh] flex items-center overflow-hidden" id="home">
      <div className="max-w-6xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Content */}
        <div className="z-10 order-2 lg:order-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-card border border-border text-text-secondary text-xs font-medium tracking-wide mb-8 backdrop-blur-sm mx-auto lg:mx-0">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            {t('hero.status')}
          </div>
          <h1 ref={titleRef} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-text-primary tracking-tight whitespace-nowrap" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}>
            Ilham Ramadani
          </h1>
          <p ref={subtitleRef} className="text-xl md:text-2xl font-medium text-text-secondary mb-6">
            {t('hero.subtitle')}
          </p>
          <p ref={descRef} className="text-text-secondary/70 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed text-base">
            {t('hero.desc')}
          </p>
          <div ref={buttonsRef} className="flex flex-wrap justify-center lg:justify-start gap-4">
            <a className="px-8 py-3.5 rounded-full bg-accent text-accent-reverse font-semibold text-sm hover:scale-105 hover:shadow-[0_0_20px_var(--glow-color)] transition-all duration-300 active:scale-95" href="#projects">
              {t('hero.viewProjects')}
            </a>
            <a className="px-8 py-3.5 rounded-full bg-card border border-border text-text-primary font-semibold text-sm hover:bg-border hover:scale-105 transition-all duration-300 active:scale-95" href="#contact">
              {t('hero.contactMe')}
            </a>
          </div>
        </div>

        {/* Right Column: Visuals */}
        <div className="relative flex justify-center items-center order-1 lg:order-2">
          <div ref={imageWrapperRef} className="relative group">
            {/* Glow Behind */}
            <div className="absolute inset-0 bg-accent/20 blur-[60px] rounded-full scale-90 group-hover:bg-accent/30 transition-all duration-700"></div>
            
            <div className="w-64 h-80 md:w-80 md:h-[400px] overflow-hidden rounded-[2rem] bg-card border border-border relative z-10 shadow-2xl backdrop-blur-xl p-2">
              <img 
                ref={imageRef}
                alt="Ilham Ramadani" 
                className="w-full h-full object-cover rounded-[1.5rem] opacity-0" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtCp4yxk4KybzPbvcvFtC2CtpWqXlVQJxLII_SVCG3ARpZrjUFD5ycUEzGFDo6p7VctR8mBBuM1tRD0fH4vJqM2CWRHbmOfHJfwwMBInk-vMzCKADbQiKNA5ZWkyUEr0uZAkQ4dE3i3BMh5iBp6CyluGG6ru6IpA9NSAQj-kQ7Ic5jGRr89CKmgSTP2ecbmZgAp76lBoiEFTjzvWBiXSy2Ik7EQg9koXKHfDQjZibclawDh69mUFSdgTWow8htyEu7FDwJ9p3xVZ-F" 
              />
              
              {/* Glass Reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/0 via-accent/10 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[1.5rem]"></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
