import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Github, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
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
      contentRef.current,
      { opacity: 0, x: -30, filter: 'blur(10px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1, ease: 'power4.out' }
    )
    .fromTo(
      formRef.current,
      { opacity: 0, x: 30, filter: 'blur(10px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1, ease: 'power4.out' },
      "-=0.8"
    );

  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t('contact.alert'));
  };

  return (
    <section ref={containerRef} className="py-32 max-w-6xl mx-auto px-6 md:px-8" id="contact">
      <div className="glass-card p-8 md:p-16 rounded-[2rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10">
          <div ref={contentRef}>
            <h2 className="text-sm font-medium text-text-secondary mb-3 tracking-widest uppercase">{t('contact.title')}</h2>
            <h3 className="text-4xl md:text-5xl font-semibold text-text-primary mb-6 tracking-tight">{t('contact.subtitle')}</h3>
            <p className="text-text-secondary/80 mb-12 leading-relaxed text-lg">
              {t('contact.desc')}
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center text-text-primary group-hover:bg-border transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium text-text-secondary uppercase tracking-widest mb-1">{t('contact.email')}</p>
                  <a href="mailto:comm@ilham.sys" className="text-text-primary font-medium hover:text-text-primary/80 transition-colors">comm@ilham.sys</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center text-text-primary group-hover:bg-border transition-colors">
                  <Github size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium text-text-secondary uppercase tracking-widest mb-1">{t('contact.github')}</p>
                  <a href="#" className="text-text-primary font-medium hover:text-text-primary/80 transition-colors">github.com/ilham-dev</a>
                </div>
              </div>
            </div>
          </div>
          
          <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-medium text-text-secondary uppercase tracking-widest px-1">{t('contact.nameLabel')}</label>
                <input className="w-full bg-card border border-border text-text-primary focus:outline-none focus:border-text-secondary/50 focus:ring-1 focus:ring-text-secondary/50 rounded-xl px-5 py-3.5 transition-all" placeholder={t('contact.namePlaceholder')} type="text" required />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-text-secondary uppercase tracking-widest px-1">{t('contact.emailLabel')}</label>
                <input className="w-full bg-card border border-border text-text-primary focus:outline-none focus:border-text-secondary/50 focus:ring-1 focus:ring-text-secondary/50 rounded-xl px-5 py-3.5 transition-all" placeholder={t('contact.emailPlaceholder')} type="email" required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-text-secondary uppercase tracking-widest px-1">{t('contact.msgLabel')}</label>
              <textarea className="w-full bg-card border border-border text-text-primary focus:outline-none focus:border-text-secondary/50 focus:ring-1 focus:ring-text-secondary/50 rounded-xl px-5 py-3.5 transition-all resize-none" placeholder={t('contact.msgPlaceholder')} rows={5} required></textarea>
            </div>
            <button className="w-full py-4 rounded-xl bg-accent text-accent-reverse font-semibold hover:bg-accent/90 hover:scale-[1.02] hover:shadow-[0_0_20px_var(--glow-color)] transition-all duration-300 active:scale-95 flex items-center justify-center gap-2">
              {t('contact.send')} <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
