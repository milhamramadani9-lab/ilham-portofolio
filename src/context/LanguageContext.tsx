import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'id' | 'en';

type Translations = Record<string, string>;

const en: Translations = {
  // Navigation
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.skills': 'Skills',
  'nav.projects': 'Projects',
  'nav.contact': 'Contact',
  
  // Hero
  'hero.status': 'Available for new opportunities',
  'hero.subtitle': 'Software Engineer & Security Researcher',
  'hero.desc': 'Crafting high-performance web applications with a focus on security architecture and modern user interfaces. Specialized in robust frontend stacks and defensive programming.',
  'hero.viewProjects': 'View Projects',
  'hero.contactMe': 'Contact Me',
  
  // About
  'about.title': 'About Profile',
  'about.subtitle': 'Background & Philosophy',
  'about.desc': 'Hello! I\'m Ilham, a technology talent operating at the intersection of software engineering and information security. I dedicate my time to exploring how technology is built, executed, and protected from various cyber vulnerabilities. My approach to learning is always hands-on—whether it\'s writing clean application code or dismantling systems in security penetration simulations.',
  
  // Skills
  'skills.title': 'Proficiency',
  'skills.subtitle': 'Technical Arsenal',
  'skills.web': 'Web Engineering',
  'skills.cyber': 'Cyber Operations',
  'skills.web.1': 'HTML5 / Architecture',
  'skills.web.2': 'CSS3 / Tailwind / UI',
  'skills.web.3': 'Python / Automation',
  'skills.web.4': 'Flask Framework',
  'skills.cyber.1': 'Web Pentesting / Burp',
  'skills.cyber.2': 'Network Analysis',
  'skills.cyber.3': 'CTF / Exploitation',
  'skills.cyber.4': 'OSINT / Intel',
  
  // Projects
  'projects.title': 'Portfolio',
  'projects.subtitle': 'Featured Deployments',
  'projects.liveDemo': 'Live Demo',
  'projects.p1.cat': 'Web / Design',
  'projects.p1.title': 'Website Portfolio',
  'projects.p1.desc': 'Premium cyber portfolio responsive with advanced micro-animations and clean code architecture.',
  'projects.p2.cat': 'Python / Flask',
  'projects.p2.title': 'QR Attendance',
  'projects.p2.desc': 'Dynamic QR code attendance system secure from replay attack manipulation and location spoofing.',
  'projects.p3.cat': 'JS / Network',
  'projects.p3.title': 'IP Calculator',
  'projects.p3.desc': 'Network subnetting calculation tool for CIDR, VLSM, and valid IP wildcards determination instantly.',

  // Contact
  'contact.title': 'Get In Touch',
  'contact.subtitle': 'Initialize Connection',
  'contact.desc': 'Ready to secure your project or build something extraordinary? Drop a message below. My inbox is always open for interesting collaborations.',
  'contact.email': 'Email',
  'contact.github': 'GitHub',
  'contact.nameLabel': 'Name',
  'contact.namePlaceholder': 'John Doe',
  'contact.emailLabel': 'Email',
  'contact.emailPlaceholder': 'john@example.com',
  'contact.msgLabel': 'Message',
  'contact.msgPlaceholder': 'How can I help you?',
  'contact.send': 'Send Message',
  'contact.alert': 'Message Transmitted via Secure Channel',
  
  // Footer
  'footer.rights': 'All rights reserved.',
};

const id: Translations = {
  // Navigation
  'nav.home': 'Beranda',
  'nav.about': 'Tentang',
  'nav.skills': 'Keahlian',
  'nav.projects': 'Proyek',
  'nav.contact': 'Kontak',
  
  // Hero
  'hero.status': 'Tersedia untuk peluang baru',
  'hero.subtitle': 'Insinyur Perangkat Lunak & Peneliti Keamanan',
  'hero.desc': 'Menciptakan aplikasi web berkinerja tinggi dengan fokus pada arsitektur keamanan dan antarmuka pengguna modern. Ahli dalam stack frontend yang kuat dan pemrograman defensif.',
  'hero.viewProjects': 'Lihat Proyek',
  'hero.contactMe': 'Hubungi Saya',
  
  // About
  'about.title': 'Profil Saya',
  'about.subtitle': 'Latar Belakang & Filosofi',
  'about.desc': 'Halo! Saya Ilham, talenta teknologi yang bergerak di persimpangan antara rekayasa perangkat lunak dan keamanan informasi. Saya mendedikasikan waktu untuk mengeksplorasi bagaimana teknologi dibangun, dijalankan, dan dilindungi dari berbagai kerentanan siber. Pendekatan belajar saya selalu hands-on—baik itu menulis kode yang bersih atau membongkar sistem dalam simulasi penetrasi.',
  
  // Skills
  'skills.title': 'Kemahiran',
  'skills.subtitle': 'Senjata Teknis',
  'skills.web': 'Rekayasa Web',
  'skills.cyber': 'Operasi Siber',
  'skills.web.1': 'HTML5 / Arsitektur',
  'skills.web.2': 'CSS3 / Tailwind / UI',
  'skills.web.3': 'Python / Otomatisasi',
  'skills.web.4': 'Framework Flask',
  'skills.cyber.1': 'Pentest Web / Burp',
  'skills.cyber.2': 'Analisis Jaringan',
  'skills.cyber.3': 'CTF / Eksploitasi',
  'skills.cyber.4': 'OSINT / Intel',
  
  // Projects
  'projects.title': 'Portofolio',
  'projects.subtitle': 'Penerapan Unggulan',
  'projects.liveDemo': 'Demo Langsung',
  'projects.p1.cat': 'Web / Desain',
  'projects.p1.title': 'Portofolio Website',
  'projects.p1.desc': 'Portofolio siber premium responsif dengan animasi mikro tingkat lanjut dan arsitektur kode bersih.',
  'projects.p2.cat': 'Python / Flask',
  'projects.p2.title': 'Absensi QR',
  'projects.p2.desc': 'Sistem absensi kode QR dinamis yang aman dari manipulasi replay attack dan pemalsuan lokasi.',
  'projects.p3.cat': 'JS / Jaringan',
  'projects.p3.title': 'Kalkulator IP',
  'projects.p3.desc': 'Alat kalkulasi subnet jaringan untuk CIDR, VLSM, dan penentuan IP wildcard yang valid secara instan.',

  // Contact
  'contact.title': 'Hubungi',
  'contact.subtitle': 'Inisialisasi Koneksi',
  'contact.desc': 'Siap mengamankan proyek Anda atau membangun sesuatu yang luar biasa? Kirim pesan di bawah ini. Kotak masuk saya selalu terbuka untuk kolaborasi menarik.',
  'contact.email': 'Email',
  'contact.github': 'GitHub',
  'contact.nameLabel': 'Nama',
  'contact.namePlaceholder': 'Budi Santoso',
  'contact.emailLabel': 'Email',
  'contact.emailPlaceholder': 'budi@contoh.com',
  'contact.msgLabel': 'Pesan',
  'contact.msgPlaceholder': 'Ada yang bisa saya bantu?',
  'contact.send': 'Kirim Pesan',
  'contact.alert': 'Pesan Dikirim via Saluran Aman',

  // Footer
  'footer.rights': 'Hak cipta dilindungi.',
};

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language | null;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'id' : 'en';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const t = (key: string) => {
    const dict = language === 'id' ? id : en;
    return dict[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
