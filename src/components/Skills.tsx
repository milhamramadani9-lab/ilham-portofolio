import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Skills() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const webColRef = useRef<HTMLDivElement>(null);
  const cyberColRef = useRef<HTMLDivElement>(null);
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
      [webColRef.current, cyberColRef.current],
      { opacity: 0, y: 40, filter: 'blur(10px)', scale: 0.96 },
      { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1, duration: 1.2, stagger: 0.2, ease: 'power4.out' },
      "-=0.6"
    );

  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 md:px-8 max-w-6xl mx-auto" id="skills">
      <div ref={headerRef} className="text-center mb-20">
        <h2 className="text-sm font-medium text-text-secondary mb-3 tracking-widest uppercase">{t('skills.title')}</h2>
        <h3 className="text-4xl md:text-5xl font-semibold text-text-primary tracking-tight">{t('skills.subtitle')}</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Web Development Column */}
        <div ref={webColRef} className="glass-card p-8 md:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors duration-700"></div>
          <h4 className="text-2xl font-semibold flex items-center gap-4 text-text-primary mb-10 relative z-10">
            <div className="p-2.5 rounded-2xl bg-card border border-border shadow-lg">
              <Terminal className="text-accent" size={24} />
            </div>
            {t('skills.web')}
          </h4>
          <div className="space-y-8 relative z-10">
            <SkillBar name={t('skills.web.1')} percentage="90%" />
            <SkillBar name={t('skills.web.2')} percentage="85%" />
            <SkillBar name={t('skills.web.3')} percentage="70%" />
            <SkillBar name={t('skills.web.4')} percentage="65%" />
          </div>
        </div>

        {/* Cyber Security Column */}
        <div ref={cyberColRef} className="glass-card p-8 md:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors duration-700"></div>
          <h4 className="text-2xl font-semibold flex items-center gap-4 text-text-primary mb-10 relative z-10">
            <div className="p-2.5 rounded-2xl bg-card border border-border shadow-lg">
              <ShieldAlert className="text-accent" size={24} />
            </div>
            {t('skills.cyber')}
          </h4>
          <div className="space-y-8 relative z-10">
            <SkillBar name={t('skills.cyber.1')} percentage="75%" />
            <SkillBar name={t('skills.cyber.2')} percentage="70%" />
            <SkillBar name={t('skills.cyber.3')} percentage="82%" />
            <SkillBar name={t('skills.cyber.4')} percentage="65%" />
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ name, percentage }: { name: string; percentage: string }) {
  return (
    <div className="skill-container">
      <div className="flex justify-between items-end mb-3">
        <span className="font-medium text-text-primary text-sm">{name}</span>
        <span className="text-xs font-semibold text-text-secondary">{percentage}</span>
      </div>
      <div className="w-full bg-border h-1.5 rounded-full overflow-hidden border border-border">
        <div 
          className="bg-accent h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_var(--glow-color)]" 
          style={{ width: percentage }}
        ></div>
      </div>
    </div>
  );
}
