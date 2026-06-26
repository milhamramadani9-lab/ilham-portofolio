import { Linkedin, Twitter, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-text-secondary text-sm">
          © {new Date().getFullYear()} Ilham Ramadani. {t('footer.rights')}
        </div>
        <div className="flex gap-8 text-text-secondary">
          <a className="hover:text-text-primary transition-colors" href="#" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a className="hover:text-text-primary transition-colors" href="#" aria-label="Twitter">
            <Twitter size={20} />
          </a>
          <a className="hover:text-text-primary transition-colors" href="#" aria-label="GitHub">
            <Github size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
