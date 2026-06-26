import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FolderOpen, QrCode, Calculator, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
      }
    });

    tl.fromTo(
      headerRef.current,
      { opacity: 0, y: 30, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power4.out' }
    )
    .fromTo(
      cardsRef.current?.children || [],
      { opacity: 0, y: 40, filter: 'blur(10px)', scale: 0.96 },
      { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out' },
      "-=0.6"
    );

  }, []);

  return (
    <section ref={containerRef} className="py-32" id="projects">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div>
            <h2 className="text-sm font-medium text-text-secondary mb-3 tracking-widest uppercase">{t('projects.title')}</h2>
            <h3 className="text-4xl md:text-5xl font-semibold text-text-primary tracking-tight">{t('projects.subtitle')}</h3>
          </div>
          <div className="h-px w-full md:w-1/3 bg-border md:mb-4 mt-6 md:mt-0"></div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard
            icon={<FolderOpen size={24} className="text-accent" />}
            category={t('projects.p1.cat')}
            title={t('projects.p1.title')}
            description={t('projects.p1.desc')}
            link="#"
            liveDemo={t('projects.liveDemo')}
          />
          <ProjectCard
            icon={<QrCode size={24} className="text-accent" />}
            category={t('projects.p2.cat')}
            title={t('projects.p2.title')}
            description={t('projects.p2.desc')}
            link="#"
            liveDemo={t('projects.liveDemo')}
          />
          <ProjectCard
            icon={<Calculator size={24} className="text-accent" />}
            category={t('projects.p3.cat')}
            title={t('projects.p3.title')}
            description={t('projects.p3.desc')}
            link="#"
            liveDemo={t('projects.liveDemo')}
          />
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ icon, category, title, description, link, liveDemo }: { icon: React.ReactNode; category: string; title: string; description: string; link: string, liveDemo: string }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <article 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative glass-card p-8 rounded-[2rem] overflow-hidden hover:scale-[1.03] hover:shadow-[0_20px_40px_-15px_var(--shadow-color)] hover:border-accent/20 transition-all duration-500 ease-out"
    >
      {/* Radial glow effect that follows mouse */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, var(--glow-color), transparent 40%)`
        }}
      />

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-10">
          <div className="w-12 h-12 bg-card border border-border rounded-2xl flex items-center justify-center shadow-lg">
            {icon}
          </div>
          <div className="text-[10px] font-medium text-text-secondary uppercase tracking-widest px-3 py-1 bg-card rounded-full border border-border">{category}</div>
        </div>
        <h3 className="text-xl font-semibold mb-4 text-text-primary">{title}</h3>
        <p className="text-text-secondary/80 mb-8 text-sm leading-relaxed">
          {description}
        </p>
        <a className="inline-flex items-center gap-2 text-text-primary text-sm font-medium hover:text-text-primary/80 transition-colors" href={link}>
          {liveDemo} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
