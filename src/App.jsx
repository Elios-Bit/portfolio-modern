import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import FollowedCompanies from '@/components/FollowedCompanies';
import Contact from '@/components/Contact';

export default function App() {
  // Langue persistée dans localStorage (fr par défaut)
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'fr');

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  return (
    <div className="font-sans antialiased text-[var(--color-text)]">
      <Header language={lang} setLanguage={setLang} />
      <main className="bg-[var(--color-bg)]">
        <About language={lang} />
        <Experience language={lang} />
        <Education language={lang} />
        <Skills language={lang} />
        <FollowedCompanies language={lang} />
        <Contact language={lang} />
      </main>

      {/* Footer simple */}
      <footer className="py-6 text-center text-sm text-[var(--color-muted)] bg-[var(--color-primary)] text-white">
        © 2026 Lasseyvi Kodjo Elie – {lang === 'fr' ? 'Tous droits réservés' : 'All rights reserved'}
      </footer>
    </div>
  );
}
