import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    gsap.fromTo(
      [titleRef.current, textRef.current],
      { opacity: 0, y: 30, filter: 'blur(10px)', scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        scale: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="py-32 relative" id="about">
      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        <div className="flex flex-col gap-8">
          <div ref={titleRef}>
            <h2 className="text-sm font-medium text-text-secondary tracking-widest uppercase mb-4">{t('about.title')}</h2>
            <h3 className="text-4xl md:text-5xl font-semibold text-text-primary">{t('about.subtitle')}</h3>
          </div>
          <div ref={textRef} className="glass-card p-8 md:p-12 rounded-[2rem] shadow-2xl">
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
              {t('about.desc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
